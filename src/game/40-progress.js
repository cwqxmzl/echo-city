/* ---------- 属性 ---------- */
function newStats(){
  const s={};
  s.str=rint(8,12); s.agi=rint(8,12); s.int=rint(8,12);
  s.cha=rint(8,12); s.con=rint(8,12); s.per=rint(8,12);
  return s;
}
function statValue(name){
  if(name==='will') return S.stats.int + Math.floor(S.stats.con/2);
  if(name==='luck') return 0;
  return (S.stats[name]||0) + (equipBonus()[name]||0);
}
/* 天赋判定加成 */
function checkBonus(name){
  let b=0;
  for(const t of S.talents){
    if(t==='eye') b+=10;
    if(t==='echo_mem') b+=15;
    if(name==='cha' && t==='charm') b+=30;
    if(name==='will' && t==='body') b+=15;
  }
  return b;
}
/* 第三十二轮：判定成功率透明化（展示用估算，含动态难度/属性/天赋/词条/环境修正） */
function checkSuccessRate(stat, dc){
  if(dc>500) return 100;
  const effDc = dynDcAdjust(dc);
  const mod = statValue(stat) + checkBonus(stat) + zoneCheckMod();
  const pct = (100 - effDc + mod) + critRange();
  return Math.max(3, Math.min(97, Math.round(pct)));
}
/* 第三十二轮：展开已折叠的已读剧情 */
function unfoldScene(){
  const v=$('view-scene'); const n=NODES[S._curNode];
  if(!v || !n) return;
  const fold=v.querySelector('.story-fold');
  if(!fold) return;
  const st=document.createElement('div');
  st.className='story';
  st.innerHTML=fillText(n.text);
  fold.replaceWith(st);
}
function combatBonus(){
  let b=12;  // 天命加身：基础命中加成
  if(S.talents.includes('wit')) b+=12;
  if(S.talents.includes('eye')) b+=16;
  if(S.items.includes('dagger')) b+=12;
  if(S.items.includes('vision')) b+=14;   // 「神之眼」：元素之力加持攻击判定
  if(S.equip.weapon && itemById(S.equip.weapon).atk) b += itemById(S.equip.weapon).atk;
  return b;
}

/* ---------- 天赋抽取 ---------- */
function pickTalents(){
  const pool = TALENTS.slice();
  const picks=[];
  while(picks.length<3 && pool.length){
    const gi = rand(pool.length);
    picks.push(pool.splice(gi,1)[0]);
  }
  return picks;
}
function applyTalent(t){
  S.talents.push(t.id);
  const m=t.mod;
  if(m.str) S.stats.str+=m.str;
  if(m.maxhp){ S.maxHp+=m.maxhp; S.hp+=m.maxhp; }
  if(m.items){ for(let i=0;i<m.items;i++){ const it=ITEMS[rand(ITEMS.length)]; S.items.push(it.id); } }
  // 天赋品级特色差：低品级容错（开局命运点+1/个）；高品级代价（开局金币-10/个）+ 经验补偿（在 gainXp 生效）
  const _pk = talentGradePerk();
  if(_pk.fateBonus>0) S.fate=(S.fate||0)+_pk.fateBonus;
  if(_pk.goldPenalty>0) S.gold=Math.max(0, S.gold-_pk.goldPenalty);
  S._gradePerkApplied = true;
  if(_pk.hasLow||_pk.hasHigh){
    setTimeout(()=>{ try{
      toastBanner('天赋品级觉醒',
        (_pk.hasLow? ('容错：命运点 +'+_pk.fateBonus+'（D/C 品级）') : '')+
        (_pk.hasLow&&_pk.hasHigh?' ｜ ':'')+
        (_pk.hasHigh? ('高品级代价：开局金币 -'+_pk.goldPenalty+'，经验 +'+Math.round(_pk.expMult*100-100)+'%') : ''),
        '#ffd27a');
    }catch(e){} }, 60);
  }
}
function talentByGrade(g){
  const pool = TALENTS.filter(t=>t.grade===g);
  return pool.length? pool[rand(pool.length)] : TALENTS[rand(TALENTS.length)];
}

/* ---------- 每局初始化 ---------- */
function newRun(){
  // 跨轮回单例统一清场：上一局的战斗/搜打撤/待跳剧情/骰面/当前节点不得残留到下一局
  //（残留 OP 会让普通战斗死亡误判「圣巢深渊·魂」，残留骰面会串进下一次判定）
  CB=null; OP=null;
  S._pendingDice=null; S._curNode=null; S._pendingWinNode=null;
  // 第四十五轮扩展：人物/探索/判定侧的临时态同样是「每局一次」语义，死亡/重开必须归零——
  // 残留 _critStreak/_consolation 会让下一局第一次判定白送大成功，_lastCheck/_rerollPending
  // 会渲染出指向上一局节点的重掷按钮，openFrag 会让本周目的见闻碎片不再触发。
  S._pendingTransit=null; S._lastCheck=null; S._rerollPending=false; S._rerollCount=0;
  S._checkHist={}; S._critStreak=0; S._fumbStreak=0; S._consolation=false;
  S.openFrag={}; S._survMsg=null;
  S._mood = moodClamp(Math.round((S._legacyMood||0)*0.5)); S._acts = {comfort:0,smite:0,loot:0};
  S._phase = rand(4); S._weather = ['calm','calm','fog','rain'][rand(4)];
  S.stats = newStats();
  if(S.permaStat) for(const k in S.permaStat) S.stats[k]+=(S.permaStat[k]||0);
  if((S.totalRuns||0)>=20 && !(S._milestones||[]).includes('r20')){ S._milestones=S._milestones||[]; S._milestones.push('r20'); for(const k in S.stats) S.stats[k]+=2; }
  S.gold = 40 + (S._keepGold||0); S._keepGold = 0;
  if((S.totalRuns||0)>=10 && !(S._milestones||[]).includes('r10')){ S._milestones=S._milestones||[]; S._milestones.push('r10'); S.gold+=20; }  // 「存档作弊」外挂可把上一局一半金币带进下一轮
  S.fate = Math.min(12, 4 + Math.floor(S.echoes/2) + (S._permFateBonus||0));   // 命运点经济：开局命运点上限 12，防回声碎片无限叠加通胀；轮回目标奖励永久加成
  if((S.totalRuns||0)>=5 && !(S._milestones||[]).includes('r5')){ S._milestones=S._milestones||[]; S._milestones.push('r5'); S.fate+=1; }  // 灵魂烙印越深，降世的底气越足
  S.items = [];
  S.talents = [];
  S.flag = {};
  S._revealed = {};
  S.level = 1; S.xp = 0; S.cls = null;
  S.skills = []; S.skillPool = [];
  S.equip = {weapon:null,armor:null,trinket:null};
  S.worldsCleared = [];
  S.roster = []; S.party = [];
  S.shards = 0; S._locDone = {};
  S.maxHp = 40 + S.stats.con*3;
  S.maxMp = 50 + S.stats.int*3;
  S.hp = S.maxHp; S.mp = S.maxMp;
  S.nodeId = null;
  S.revealedSelf=false;
  S.reEcho=0; S.bp=0;
  S._runGold0=S.gold; S._runEcho0=S.echoes;
  S._runDeath=false; S._rerollsThisRun=0;
}
/* ===== 第三十六轮：开局随机前置见闻（让每局开头的剧情不再复读） ===== */
const OPENING_EVENTS = [
  {id:'c1_open_1', title:'街角收音机', tagline:'周目见闻 · 前置',
   text:'锈红色的晨光里，街角一台摔裂的收音机突然通了电，沙沙的电流声里，传出一段和你嗓音一模一样的独白——是上周目的你，在给这周目的你留话。\n\n“……如果又走到老地方，别急着打。绕一下。墙后面那东西，这次会不一样。”\n\n话音落下，收音机吐出一枚发亮的碎片。',
   mk:t=>[ {text:'拧大音量，听完它',tag:'聆听',kind:'effect',apply:s=>{s.echoes=(s.echoes||0)+1;},goto:t},
           {text:'关掉它，继续赶路',tag:'前行',kind:'next',goto:t} ]},
  {id:'c1_open_2', title:'灰袍人的纸条', tagline:'周目见闻 · 前置',
   text:'灰袍人不知何时站在你三步之外，没等你开口，往你手里塞了一张纸条，便消失在锈红的雾里。\n\n纸条上只有一行字：「这周目的活路，在 {world}。」',
   mk:t=>[ {text:'折好收进怀里',tag:'收下',kind:'effect',apply:s=>{s.fate=Math.min(12,(s.fate||0)+1);},goto:t},
           {text:'揉成团丢掉',tag:'前行',kind:'next',goto:t} ]},
  {id:'c1_open_3', title:'红漆涂鸦', tagline:'周目见闻 · 前置',
   text:'废弃游戏厅的卷帘门上，有人用红漆刷了一行大字——上面写着你上周目的死法和日期，一笔一划都透着熟悉。\n\n就像有人一直在替你记着。',
   mk:t=>[ {text:'盯着看了一会儿',tag:'凝望',kind:'effect',apply:s=>{s.xp=(s.xp||0)+12;},goto:t},
           {text:'用袖子擦掉它',tag:'释然',kind:'effect',apply:s=>{s._acts=s._acts||{comfort:0,smite:0,loot:0};s._acts.comfort=(s._acts.comfort||0)+1;},goto:t} ]},
  {id:'c1_open_4', title:'叼钥匙的猫', tagline:'周目见闻 · 前置',
   text:'路灯下蹲着一只灰毛猫，嘴里叼着一把旧钥匙，眼睛直勾勾地盯着你，尾巴慢悠悠地摇。\n\n它像是专程在等你。',
   mk:t=>[ {text:'跟着它走',tag:'跟随',desc:'说不定有好事（难度 · 有点棘手）',kind:'check',stat:'agi',dc:38,succ:t,fail:t,
             succText:'（1d100+敏捷 判定成功）猫领着你绕进一条死巷，从排水口扒出一件还能用的装备。',
             failText:'猫轻巧地钻进巷子深处，眨眼不见了。你耸耸肩，继续赶路。'},
           {text:'不去追，赶路要紧',tag:'前行',kind:'next',goto:t} ]},
];
function resetRun(){ newRun(); S.run++; checkAchievements(); }

/* ---------- 职业 ---------- */
function applyClass(cid){
  const c = classById(cid); if(!c) return;
  S.cls = cid;
  S.stats.str+=c.str; S.stats.agi+=c.agi; S.stats.int+=c.int;
  S.stats.cha+=c.cha; S.stats.con+=c.con; S.stats.per+=c.per;
  S.maxHp += 10 + c.maxHp*3; S.hp = S.maxHp;
  S.maxMp = 50 + S.stats.int*3; S.mp = S.maxMp;
  S.skillPool = c.pool.slice();
  S.skills = c.skills.slice();
  S.equip.weapon = c.weapon || 'iron_sword'; S.equip.armor = c.armor || 'cloth';
  S.gold += 20;
  S.hp = S.maxHp; S.mp = S.maxMp;  // 满状态入世，开局即巅峰
  if(!S.voice) S.voice = rollVoice();  // 觉醒内心声音
}
function renderClassSelect(){
  S.nodeId='class';
  S._classPick=null;   // 每次重进职业选择都清空旧选择，避免上一次的迟到定时器重复入世/应用旧职业
  updateHUD();
  const v=$('view-class');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">轮回历第 ${S.run} 周目 · 入世</div>
      <div class="scene-title">选择你的职业</div>
      <div class="scene-tagline">职业决定初始属性偏向、初始装备，以及可修习的技能</div>
      <div class="story">灵魂烙印已经烙下。\n\n但在踏入这座城之前，你还需要一副“皮囊”和一个“身份”。\n\n系统提示音再次响起：\n\n“检测到灵魂烙印。请选择入世职业——它将决定你在这座城里的战斗方式。”</div>
      <div class="class-cards" id="class-cards"></div>
    </div>`;
  const box=$('class-cards');
  CLASSES.forEach(c=>{
    const card=document.createElement('div');
    card.className='ccard';
    const statDesc = ['力量','敏捷','智力','魅力','体质','感知'].map((k,i)=>{
      const v=[c.str,c.agi,c.int,c.cha,c.con,c.per][i];
      return v? `${k} +${v}` : null;
    }).filter(Boolean).join(' · ');
    card.innerHTML = `
      <div class="cl-name">${esc(c.name)}</div>
      <div class="cl-role">${esc(c.role)}</div>
      <div class="cl-desc">${esc(c.desc)}</div>
      <div class="cl-stat">初始：${esc(statDesc)} ｜ 生命上限 +${c.maxHp}</div>
      <div class="cl-skill">初始技能：${c.skills.map(s=>esc(SKILLS[s].name)).join('、')}</div>`;
    card.onclick=()=>{
      box.querySelectorAll('.ccard').forEach(x=>x.style.borderColor='var(--line)');
      card.style.borderColor='var(--gold)';
      S._classPick=c.id;
      setTimeout(()=>{
        // 450ms 跳转窗口内玩家可能连点了别的职业卡、或状态已被重置：只入世一次，且只认最后一次选择。
        if(S.nodeId!=='class' || S._classPick!==c.id) return;
        applyClass(c.id);
        updateHUD();
        renderHub();
      }, 450);
    };
    box.appendChild(card);
  });

  (S.customClasses||[]).forEach(c=>{
    const card=document.createElement('div');
    card.className='ccard cc-custom';
    const statDesc = ['力量','敏捷','智力','魅力','体质','感知'].map((k,i)=>{
      const v=[c.str,c.agi,c.int,c.cha,c.con,c.per][i];
      return v? `${k} +${v}` : null;
    }).filter(Boolean).join(' · ');
    card.innerHTML = `
      <div class="cl-name">${esc(c.name)} <span style="font-size:11px;color:var(--cyan)">· 自创</span></div>
      <div class="cl-role">${esc(c.role)}</div>
      <div class="cl-desc">${esc(c.desc)}</div>
      <div class="cl-stat">初始：${esc(statDesc)} ｜ 生命上限 +${c.maxHp}</div>
      <div class="cl-skill">初始技能：${c.skills.map(s=>esc((SKILLS[s]||(S.customSkills||{})[s]||{name:s}).name)).join('、')}</div>`;
    card.onclick=()=>{
      box.querySelectorAll('.ccard').forEach(x=>x.style.borderColor='var(--line)');
      card.style.borderColor='var(--gold)';
      S._classPick=c.id;
      setTimeout(()=>{
        // 450ms 跳转窗口内玩家可能连点了别的职业卡、或状态已被重置：只入世一次，且只认最后一次选择。
        if(S.nodeId!=='class' || S._classPick!==c.id) return;
        applyClass(c.id);
        updateHUD();
        renderHub();
      }, 450);
    };
    box.appendChild(card);
  });
  const addCard=document.createElement('div');
  addCard.className='ccard cc-add';
  addCard.innerHTML = `
    <div class="cl-name" style="color:var(--gold)">✒ 创建自定义职业</div>
    <div class="cl-role">自命名 · 自定属性 · 自选技能</div>
    <div class="cl-desc">从全技能库（含自创技能）里，铸一个只属于你的身份。创建后永久保留，每轮可选。</div>
    <div class="cl-stat" style="color:var(--cyan)">自由加点 6 点 · 初始技能 1-3 个</div>`;
  addCard.onclick=()=>renderCustomClass();
  box.appendChild(addCard);

  showView('class');
}

/* ---------- 第三十五轮：自定义职业 / 技能工坊 ---------- */
const CUST_STAT_KEYS = ['str','agi','int','cha','con','per'];
const CUST_STAT_NAMES = ['力量','敏捷','智力','魅力','体质','感知'];
function renderCustomClass(){
  S.nodeId='customclass';
  updateHUD();
  const v=$('view-customclass');
  let pts = 6;
  const alloc = {str:0,agi:0,int:0,cha:0,con:0,per:0};
  const picked = [];
  const allSkills = () => Object.keys(SKILLS).concat(Object.keys(S.customSkills||{}));
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">自定义职业 · 工坊</div>
      <div class="scene-title">✒ 创建你的专属职业</div>
      <div class="scene-tagline">自命名、自定属性、自选技能——你说了算。创建后永久保留，供后续周目选用。</div>
      <div class="story">系统提示音响起：\n\n“检测到自定义请求。权限：已授予。\n\n请定义你的职业名、属性倾向与初始技能——这座城，尊重每一个不走寻常路的灵魂。”</div>
      <div style="margin:14px 0 4px"><label>职业名（2-8 字）</label><input id="cc-name" class="tinput" maxlength="8" placeholder="例：铸星者 / 断罪官 / 摆烂王"></div>
      <div style="margin:10px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">属性加点 · 剩余 <b id="cc-pts">6</b> 点（每种上限 4）</div>
      <div id="cc-stats" style="display:flex;flex-wrap:wrap;gap:8px"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">初始技能 · 选 1-3 个（全技能库 · 含自创）<span style="color:var(--ink-dim)">已选 <b id="cc-sel">0</b>/3</span></div>
      <div id="cc-skills" style="display:flex;flex-wrap:wrap;gap:8px"></div>
      <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="cact" style="flex:1" id="cc-save">✒ 创建并入世</button>
        <button class="cact ghost" style="flex:1" data-action="renderClassSelect">返回</button>
      </div>
      <div id="cc-list" style="margin-top:14px"></div>
    </div>`;
  function drawStats(){
    const box=$('cc-stats'); box.innerHTML='';
    CUST_STAT_NAMES.forEach((nm,idx)=>{
      const k=CUST_STAT_KEYS[idx];
      const d=document.createElement('div');
      d.className='cc-stat';
      d.innerHTML = `<span>${nm} <b>${alloc[k]}</b></span><button class="cact sm" data-k="${k}" data-d="-1">−</button><button class="cact sm" data-k="${k}" data-d="1">+</button>`;
      d.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        const kk=b.dataset.k, dd=parseInt(b.dataset.d);
        const next=alloc[kk]+dd;
        if(dd>0 && (pts<=0 || next>4)) return;
        if(dd<0 && next<0) return;
        alloc[kk]=next; pts-=dd;
        $('cc-pts').textContent=pts;
        drawStats();
      });
      box.appendChild(d);
    });
  }
  function drawSkills(){
    const box=$('cc-skills'); box.innerHTML='';
    allSkills().forEach(sid=>{
      const sk = SKILLS[sid] || (S.customSkills||{})[sid];
      const on = picked.indexOf(sid)>=0;
      const d=document.createElement('div');
      d.className='cc-skill'+(on?' on':'');
      d.innerHTML = `<span class="sk-name">${esc(sk.name)}</span><span class="sk-mp">◆ ${sk.mp}</span><span class="sk-desc">${esc(sk.desc)}</span>`;
      d.onclick=()=>{
        const i=picked.indexOf(sid);
        if(i>=0){ picked.splice(i,1); }
        else { if(picked.length>=3){ toastBanner('技能已满', '最多携带 3 个初始技能。', '#ffb64d'); return; } picked.push(sid); }
        $('cc-sel').textContent=picked.length;
        drawSkills();
      };
      box.appendChild(d);
    });
  }
  drawStats(); drawSkills();
  const lst=$('cc-list');
  if((S.customClasses||[]).length){
    lst.innerHTML = '<div style="font-size:12px;color:var(--cyan);margin-bottom:6px">已创建职业</div>' +
      (S.customClasses||[]).map(c=>`<div class="cc-row">${esc(c.name)} · ${esc(c.role)} · ${c.skills.map(x=>esc((SKILLS[x]||(S.customSkills||{})[x]||{name:x}).name)).join('/')} <button class="cact sm" data-action="ccDelete" data-args='${JSON.stringify([c.id])}'>删除</button></div>`).join('');
  }
  $('cc-save').onclick=()=>{
    const nm=$('cc-name').value.trim();
    if(!nm || nm.length<2){ toastBanner('缺职业名', '先给你的职业起个名字（2-8 字）。', '#ffb64d'); return; }
    if(picked.length<1){ toastBanner('没选技能', '至少选 1 个初始技能。', '#ffb64d'); return; }
    const total = CUST_STAT_KEYS.reduce((a,k)=>a+alloc[k],0);
    if(total!==6){ toastBanner('属性点未用完', '把 6 点属性加完再入世。', '#ffb64d'); return; }
    const id = 'cc_' + Date.now().toString(36);
    const role = CUST_STAT_NAMES.map((n,i)=>alloc[CUST_STAT_KEYS[i]]? n+'+'+alloc[CUST_STAT_KEYS[i]] : null).filter(Boolean).join(' ') + ' · 自定义';
    const c = {id, name:nm, role, desc:`由你亲手铸造的专属职业「${nm}」：属性倾向 ${role}，初始技能 ${picked.map(x=>(SKILLS[x]||(S.customSkills||{})[x]||{name:x}).name).join('、')}。`, str:alloc.str, agi:alloc.agi, int:alloc.int, cha:alloc.cha, con:alloc.con, per:alloc.per, maxHp:6, weapon:null, armor:null, skills:picked.slice(0,3), pool:allSkills()};
    S.customClasses = S.customClasses||[]; S.customClasses.push(c);
    try{ storageSet('echo_custom_classes', JSON.stringify(S.customClasses)); }catch(_){}
    toastBanner('职业已创建', `「${nm}」已永久加入职业库，下次轮回也能选。`, '#7ef0c0');
    renderClassSelect();
  };
  showView('customclass');
}
function ccDelete(id){
  S.customClasses = (S.customClasses||[]).filter(c=>c.id!==id);
  try{ storageSet('echo_custom_classes', JSON.stringify(S.customClasses)); }catch(_){}
  renderCustomClass();
}
function renderSkillForge(){
  S.nodeId='skillforge';
  updateHUD();
  const v=$('view-skillforge');
  const tmpls = [
    {t:'atk', n:'攻击', desc:'按属性造成伤害（可选无视防御 / 多段 / 吸血 / 冻结）'},
    {t:'heal', n:'治疗', desc:'回复最大生命的一定比例'},
    {t:'def', n:'护盾', desc:'两回合减伤 60%'},
    {t:'buff', n:'增益', desc:'攻击强化 / 先手 / 必中 / 嘲讽 / 狂暴 之一'}
  ];
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">技能工坊</div>
      <div class="scene-title">🔧 铸一枚属于你的技能</div>
      <div class="scene-tagline">效果模板 + 属性倾向 + 威力档位 → 生成可入库、可携带、可战斗的真实技能。与原生技能同规则。</div>
      <div style="margin:14px 0 4px"><label>技能名（2-8 字）</label><input id="sf-name" class="tinput" maxlength="8" placeholder="例：灭世黄瓜 / 摆烂光环 / 晚安拳"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">效果模板</div>
      <div id="sf-tmpl" style="display:flex;flex-wrap:wrap;gap:8px"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">属性倾向</div>
      <div id="sf-attr" style="display:flex;gap:8px"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">威力档位</div>
      <div id="sf-pow" style="display:flex;gap:8px"></div>
      <div style="margin:12px 0 4px;font-size:12px;color:var(--cyan);letter-spacing:.1em">特殊效果</div>
      <div id="sf-extra" style="display:flex;flex-wrap:wrap;gap:8px"></div>
      <div id="sf-preview" style="margin-top:14px"></div>
      <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="cact" style="flex:1" id="sf-save">🔧 铸就技能</button>
        <button class="cact ghost" style="flex:1" data-action="renderHub">返回</button>
      </div>
      <div id="sf-list" style="margin-top:14px"></div>
    </div>`;
  let tmpl='atk', attr='str', pow=1;
  const EXTRA_ATK=[{k:'arm',n:'无视防御',d:'穿透防御'},{k:'multi',n:'多段',d:'伤害分 2 段'},{k:'vamp',n:'吸血',d:'造成伤害 20% 回血'},{k:'freeze',n:'冻结',d:'30% 概率冻结一回合'}];
  const EXTRA_BUFF=[{k:'atkup',n:'攻击强化',d:'攻击力 +50%，2 回合'},{k:'haste',n:'先手',d:'本回合先手，闪避 +30'},{k:'aim',n:'必中',d:'下一次攻击必定命中'},{k:'taunt',n:'嘲讽',d:'下回合受击伤害 -40%'},{k:'rage',n:'狂暴',d:'暴击率 +50%，2 回合'}];
  let extraAtk={}, buffK='atkup';
  const ATTRS=[['str','力量'],['agi','敏捷'],['int','智力']];
  const POWS=[[0,'轻 · 1.0 倍',1],[1,'中 · 1.5 倍',1.5],[2,'重 · 2.0 倍',2]];
  function drawTmpl(){
    const box=$('sf-tmpl'); box.innerHTML='';
    tmpls.forEach(t=>{
      const d=document.createElement('div');
      d.className='cc-skill'+(tmpl===t.t?' on':'');
      d.innerHTML = `<span class="sk-name">${t.n}</span><span class="sk-desc">${t.desc}</span>`;
      d.onclick=()=>{ tmpl=t.t; drawTmpl(); drawExtra(); drawPrev(); };
      box.appendChild(d);
    });
  }
  function drawAttr(){
    const box=$('sf-attr'); box.innerHTML='';
    ATTRS.forEach(a=>{
      const d=document.createElement('div');
      d.className='cc-skill'+(attr===a[0]?' on':'');
      d.innerHTML = `<span class="sk-name">${a[1]}</span>`;
      d.onclick=()=>{ attr=a[0]; drawAttr(); drawPrev(); };
      box.appendChild(d);
    });
  }
  function drawPow(){
    const box=$('sf-pow'); box.innerHTML='';
    POWS.forEach(p=>{
      const d=document.createElement('div');
      d.className='cc-skill'+(pow===p[2]?' on':'');
      d.innerHTML = `<span class="sk-name">${p[2]}</span>`;
      d.onclick=()=>{ pow=p[2]; drawPow(); drawPrev(); };
      box.appendChild(d);
    });
  }
  function drawExtra(){
    const box=$('sf-extra'); if(!box) return;
    box.innerHTML='';
    if(tmpl==='atk'){
      EXTRA_ATK.forEach(e=>{
        const d=document.createElement('div');
        d.className='cc-skill'+(extraAtk[e.k]?' on':'');
        d.innerHTML = `<span class="sk-name">${e.n}</span><span class="sk-desc">${e.d}</span>`;
        d.onclick=()=>{ extraAtk[e.k]=!extraAtk[e.k]; drawExtra(); drawPrev(); };
        box.appendChild(d);
      });
    } else if(tmpl==='buff'){
      EXTRA_BUFF.forEach(e=>{
        const d=document.createElement('div');
        d.className='cc-skill'+(buffK===e.k?' on':'');
        d.innerHTML = `<span class="sk-name">${e.n}</span><span class="sk-desc">${e.d}</span>`;
        d.onclick=()=>{ buffK=e.k; drawExtra(); drawPrev(); };
        box.appendChild(d);
      });
    }
  }
  function drawPrev(){
    const nm=$('sf-name') ? ($('sf-name').value.trim() || '未命名') : '未命名';
    let desc;
    if(tmpl==='atk'){ const pa=ATTRS.find(a=>a[0]===attr)[1]; desc=`${pow} 倍${pa}伤害（自创）`; }
    else if(tmpl==='heal'){ desc=`回复 ${Math.round([0.35,0.5,0.65][POWS.findIndex(p=>p[2]===pow)]*100)}% 生命上限（自创）`; }
    else if(tmpl==='def'){ desc='获得护盾，两回合减伤 60%（自创）'; }
    else { const bd={atkup:'攻击力 +50%，持续 2 回合',haste:'本回合先手，闪避 +30',aim:'下一次攻击必定命中',taunt:'下回合受击伤害 -40%',rage:'暴击率 +50%，持续 2 回合'}[buffK]; desc='增益：'+(bd||'攻击强化')+'（自创）'; }
    const mp = tmpl==='atk' ? Math.round(8+pow*6) : tmpl==='heal' ? Math.round(12+pow*5) : 10;
    $('sf-preview').innerHTML = `<div class="cc-row">预览：<b>${esc(nm)}</b> · ◆${mp} · ${esc(desc)}</div>`;
  }
  drawTmpl(); drawAttr(); drawPow(); drawExtra(); drawPrev();
  $('sf-name').addEventListener('input', drawPrev);
  const ck=Object.keys(S.customSkills||{});
  const lst=$('sf-list');
  if(ck.length){
    lst.innerHTML = '<div style="font-size:12px;color:var(--cyan);margin-bottom:6px">已铸技能</div>' +
      ck.map(id=>{ const sk=S.customSkills[id]; return `<div class="cc-row">${esc(sk.name)} · ◆${sk.mp} · ${esc(sk.desc)} <button class="cact sm" data-action="sfDelete" data-args='${JSON.stringify([id])}'>删除</button></div>`; }).join('');
  }
  $('sf-save').onclick=()=>{
    const nm=$('sf-name').value.trim();
    if(!nm || nm.length<2){ toastBanner('缺技能名', '给你的技能起个名字（2-8 字）。', '#ffb64d'); return; }
    const id='cs_'+Date.now().toString(36);
    let sk;
    if(tmpl==='atk'){
      const ex=[];
      if(extraAtk.arm) ex.push('无视防御');
      if(extraAtk.multi) ex.push('多段');
      if(extraAtk.vamp) ex.push('吸血');
      if(extraAtk.freeze) ex.push('冻结');
      sk = {name:nm, type:'atk', mp:Math.round(8+pow*6), power:pow, desc:`${pow} 倍${ATTRS.find(a=>a[0]===attr)[1]}伤害${ex.length?'（'+ex.join('、')+'）':''}的自创技能`};
      if(attr==='int') sk.int=true;
      if(extraAtk.arm) sk.arm=true;
      if(extraAtk.multi) sk.hits=2;
      if(extraAtk.vamp) sk.lifesteal=true;
      if(extraAtk.freeze) sk.freeze=true;
    } else if(tmpl==='heal'){
      const hv=[0.35,0.5,0.65][POWS.findIndex(p=>p[2]===pow)];
      sk = {name:nm, type:'heal', mp:Math.round(12+pow*5), heal:hv, desc:`回复 ${Math.round(hv*100)}% 生命上限的自创技能`};
    } else if(tmpl==='def'){
      sk = {name:nm, type:'def', mp:10, guard:true, desc:'获得护盾，接下来两回合减伤 60%（自创）'};
    } else {
      const bk = buffK;
      const bd = {atkup:'攻击力 +50%，持续 2 回合', haste:'本回合先手，闪避 +30', aim:'下一次攻击必定命中', taunt:'下回合受击伤害 -40%', rage:'暴击率 +50%，持续 2 回合'}[bk];
      sk = {name:nm, type:'buff', mp:10, desc:`增益：${bd||'攻击强化'}（自创）`};
      sk[bk]=true;
    }
    S.customSkills = S.customSkills||{}; S.customSkills[id]=sk;
    if(!S.skillPool.includes(id)) S.skillPool.push(id);
    try{ storageSet('echo_custom_skills', JSON.stringify(S.customSkills)); }catch(_){}
    toastBanner('技能已铸', `「${nm}」已永久加入技能库，可用于自定义职业。`, '#7ef0c0');
    renderSkillForge();
  };
  showView('skillforge');
}
function sfDelete(id){
  delete S.customSkills[id];
  try{ storageSet('echo_custom_skills', JSON.stringify(S.customSkills)); }catch(_){}
  renderSkillForge();
}

/* ---------- 经验 / 升级 ---------- */
function gainXp(amount){
  if(hasBooster('exp')) amount = Math.floor(amount*2);  // 「升级加速」外挂：经验 +100%
  if(S._gradePerkApplied) amount = Math.round(amount * talentGradePerk().expMult);  // 高品级天赋：经验 +15%/个（代价的补偿）
  if(S._permXp) amount = Math.round(amount * (1 + S._permXp));  // 轮回目标奖励：经验 +10%
  S.xp += amount;
  let ups=0;
  const learned=[];
  const breakthrough=[];
  while(S.xp >= xpNeed(S.level)){
    S.xp -= xpNeed(S.level);
    S.level++;
    ups++;
    const keys=['str','agi','int','cha','con','per'];
    keys.forEach(k=>S.stats[k] += 2);
    S.maxHp += 15; S.hp += 15;
    S.maxMp += 8;  S.mp += 8;
    // 境界突破 · 必抽一条永久词条（《高武：肉鸽词条》——增益永久留存，数值炸穿）
    const tg = grantBreakthroughTag();
    if(tg) breakthrough.push(tg);
    // 升级可学一个职业池中的新技能
    const c = classById(S.cls);
    if(c){
      const can = c.pool.filter(s=>!S.skillPool.includes(s));
      if(can.length){ const ns = can[rand(can.length)]; S.skillPool.push(ns); learned.push(SKILLS[ns].name); }
    }
  }
  updateHUD();
  if(ups>0){
    let html = `<div class="levelup"><div class="lu-title">✦ 等级提升 → Lv.${S.level}</div>`;
    html += `<div class="lu-sub">全属性 +2 · 生命上限 +15 · 法力上限 +8</div>`;
    if(breakthrough.length) html += `<div class="lu-skill" style="color:#ffd700">⚡ 境界突破 · 觉醒词条：${breakthrough.join('、')}</div>`;
    if(learned.length) html += `<div class="lu-skill">习得新技能：${learned.join('、')}（可在「角色」面板更换携带）</div>`;
    html += `<div class="choices" style="margin-top:12px"><div class="choice" id="lu-close" style="text-align:center">收下</div></div></div>`;
    const wrap=document.createElement('div'); wrap.innerHTML=html;
    const lu = wrap.firstChild;
    document.body.appendChild(lu);
    $('lu-close').onclick=()=>{ lu.remove(); };
  }
}

/* ---------- 背包 / 装备 / 道具 ---------- */
function addItem(id, n){
  n = n||1;
  for(let i=0;i<n;i++) S.items.push(id);
  updateHUD();
}
function removeItemAt(idx){ S.items.splice(idx,1); updateHUD(); }
function countItem(id){ return S.items.filter(i=>i===id).length; }
function equipSlot(itemId){
  const it = itemById(itemId); if(!it||!(it.type==='weapon'||it.type==='armor'||it.type==='trinket')) return;
  // 若背包里已有同槽装备，先回收再换上
  const slot = it.type;
  if(S.equip[slot]){
    const old = S.equip[slot];
    S.equip[slot]=null;
    if(!S.items.includes(old)) S.items.push(old);
  }
  S.equip[slot]=itemId;
  const idx = S.items.indexOf(itemId);
  if(idx>=0) S.items.splice(idx,1);
  S.maxHp = Math.max(S.maxHp, 20 + S.stats.con*2);
  if(S.hp>S.maxHp) S.hp=S.maxHp;
  updateHUD();
}
function unequipSlot(slot){
  if(!S.equip[slot]) return;
  S.items.push(S.equip[slot]);
  S.equip[slot]=null;
  updateHUD();
}
function useItem(itemId){
  const it = itemById(itemId);
  if(!it) return false;
  if(it.type==='consumable'){
    if(it.use==='heal'){ S.hp=Math.min(S.maxHp,S.hp+it.val); }
    else if(it.use==='mp'){ S.mp=Math.min(S.maxMp,S.mp+it.val); }
    else if(it.use==='fate'){ S.fate+=it.val; }
    else if(it.use==='reveal'){
      const _n = S.nodeId && NODES[S.nodeId];
      const hasHidden = _n && (_n.choices||[]).some(c=>c.hidden);
      if(!hasHidden){ toastBanner('记忆卡','当前场景没有隐藏选项可揭示，先留着。','#7fe0d0'); return false; }
      S._revealed = S._revealed||{};
      S._revealed[S.nodeId] = true;
      toastBanner('记忆卡生效','「？？？？」的选项，浮现了出来。','#ffb64d');
      updateHUD();
      if(NODES[S.nodeId]) renderScene(NODES[S.nodeId]);
    }
    const idx = S.items.indexOf(itemId);
    if(idx>=0) S.items.splice(idx,1);
    updateHUD();
    return true;
  }
  return false;
}

/* ---------- 文本填充 ---------- */
function fillText(t){
  let h = esc(t);
  h = h.split('{run}').join(S.run);
  h = h.split('{shards}').join(String(S.shards||0));
  h = h.split('{gold}').join(String(S.gold||0));
  h = h.split('{worlds}').join(String((S.worldsCleared||[]).length));
  h = h.split('{deaths}').join(String(S._deaths||0));
  h = h.split('{rerolls}').join(String(S._rerolls||0));
  h = h.split('{title}').join(esc(S.title||'无名旅者'));
  h = h.split('{hp}').join(String(Math.max(0,S.hp))+'/'+String(S.maxHp));
  h = h.split('{talents}').join(S.talents.map(id=>{
    const t=TALENTS.find(x=>x.id===id); return `「${t.name}」`; }).join('　'));
  h = h.replace(/\{echo\}([\s\S]*?)\{\/echo\}/g,'<span class="echo">$1</span>');
  h = h.replace(/\{mind\}([\s\S]*?)\{\/mind\}/g,'<em class="mind">$1</em>');
  h = h.replace(/\{hl\}([\s\S]*?)\{\/hl\}/g,'<span class="hl">$1</span>');
  h = h.replace(/\{hlr\}([\s\S]*?)\{\/hlr\}/g,'<span class="hlr">$1</span>');
  h = h.replace(/\{hlc\}([\s\S]*?)\{\/hlc\}/g,'<span class="hlc">$1</span>');
  h = h.replace(/\{echo\}/g,'<span class="echo">').replace(/\{\/echo\}/g,'</span>');
  return h;
}
function showView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  const v = $('view-'+name); if(v) v.classList.add('active');
  /* 框架统一：每次切换视图回到顶部，保证浏览位置可预期 */
  if(v) v.scrollTop = 0;
  window.scrollTo(0,0);
}
function updateHUD(){
  const hud=$('hud'); hud.classList.add('on');
  $('hud-hp').textContent = Math.max(0,S.hp)+'/'+S.maxHp;
  const f=$('hud-hpbar'); f.style.width = Math.max(0,S.hp/S.maxHp*100)+'%';
  f.classList.toggle('low', S.hp/S.maxHp<0.3);
  $('hud-mp').textContent = Math.max(0,S.mp)+'/'+S.maxMp;
  const mf=$('hud-mpbar'); mf.style.width = Math.max(0,S.mp/S.maxMp*100)+'%';
  $('hud-lv').textContent = S.level + (S.cls? ' · '+classById(S.cls).name : '');
  $('hud-run').textContent = S.run;
  const nn = S.nodeId && NODES[S.nodeId];
  $('hud-chap').textContent = nn ? nn.chap : (S.nodeId==='combat'?'战斗':(S.nodeId==='operation'?'箱庭探索':(S.nodeId==='worlds'?'任务板':(S.nodeId==='char'?'角色':(S.nodeId==='map'?'箱庭地图':(S.nodeId==='loc'?(locById(S._location)||{}).name:'—'))))));
  $('hud-fate').textContent = '◆ '+S.fate;
  $('hud-echo').textContent = '◈ '+S.echoes;
  $('hud-gold').textContent = '◎ '+S.gold;
  const invBtn=$('btn-inv');
  invBtn.onclick = ()=>{
    if(S.nodeId==='char'){ closeChar(); return; }
    if(S.nodeId && S.nodeId!=='title') renderChar();
  };
  const mapBtn=$('btn-map');
  mapBtn.onclick = ()=>{
    if(S.nodeId==='map' || S.nodeId==='hub'){ return; }
    if(S.nodeId && S.nodeId!=='title') renderHub();
  };
  const qBtn=$('btn-quest');
  if(qBtn){ qBtn.onclick=()=>{ if(S.nodeId && S.nodeId!=='title') renderQuest(); }; }
  checkQuestAuto();
}
