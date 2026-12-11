/* ---------- 世界特色产物池（箱庭探索 · 随机掉落） ---------- */
/* kind: gold 金币 / item 道具 / skill 技能 / fate 命运点 / echo 回响碎片 */
const WORLD_TREASURE = {
  sky:[
    {n:'风鸣石', kind:'gold', min:8, max:16},
    {n:'风羽护符', kind:'item', id:'windfeather'},
    {n:'风刃残篇', kind:'skill', id:'blade'},
    {n:'云海回响', kind:'echo', min:1, max:2}
  ],
  wuxia:[
    {n:'黑市银票', kind:'gold', min:10, max:20},
    {n:'玄铁重剑', kind:'item', id:'darksteel'},
    {n:'秘制金疮药', kind:'item', id:'potion'},
    {n:'武林人脉', kind:'fate', min:1, max:1}
  ],
  xianxia:[
    {n:'下品灵石', kind:'gold', min:10, max:20},
    {n:'千年灵根', kind:'item', id:'spiritroot'},
    {n:'御剑残卷', kind:'skill', id:'swordarts'},
    {n:'剑意共鸣', kind:'echo', min:1, max:2}
  ],
  ocean:[
    {n:'沉船金币', kind:'gold', min:12, max:22},
    {n:'珊瑚鳞甲', kind:'item', id:'coral_armor'},
    {n:'潮汐斩谱', kind:'skill', id:'tide'},
    {n:'深海明珠', kind:'fate', min:1, max:1}
  ],
  apoc:[
    {n:'军用罐头', kind:'gold', min:12, max:20},
    {n:'能量核心', kind:'item', id:'mpotion'},
    {n:'能量爆发', kind:'skill', id:'energy'},
    {n:'幸存者标记', kind:'echo', min:1, max:2}
  ],
  fantasy:[
    {n:'龙巢财宝', kind:'gold', min:14, max:24},
    {n:'龙鳞甲', kind:'item', id:'dragon_scale'},
    {n:'龙血药剂', kind:'item', id:'potion'},
    {n:'龙威祝福', kind:'fate', min:1, max:1}
  ],
  sci:[
    {n:'星尘合金', kind:'gold', min:14, max:22},
    {n:'外骨骼装甲', kind:'item', id:'exo'},
    {n:'黑客协议', kind:'skill', id:'hack'},
    {n:'深空回响', kind:'echo', min:1, max:2}
  ],
  inf:[
    {n:'副本结算币', kind:'gold', min:16, max:26},
    {n:'核心残片', kind:'item', id:'core_shard'},
    {n:'副本秘钥', kind:'fate', min:1, max:2},
    {n:'多元回响', kind:'echo', min:1, max:3}
  ],
  zelda:[
    {n:'卢比', kind:'gold', min:12, max:24},
    {n:'驱魔之剑', kind:'item', id:'mastersword'},
    {n:'勇者之心', kind:'fate', min:1, max:1},
    {n:'神庙回响', kind:'echo', min:1, max:2}
  ],
  hollow:[
    {n:'圣巢古币', kind:'gold', min:12, max:22},
    {n:'虚空碎片', kind:'item', id:'mpotion'},
    {n:'苍白之爪', kind:'skill', id:'pale'},
    {n:'虫巢回响', kind:'echo', min:1, max:2}
  ],
  elden:[
    {n:'卢恩', kind:'gold', min:16, max:28},
    {n:'黄金律法印', kind:'item', id:'golden_seal'},
    {n:'赐福回响', kind:'echo', min:1, max:2},
    {n:'玛丽卡祝福', kind:'fate', min:1, max:1}
  ],
  pet:[
    {n:'精灵金币', kind:'gold', min:10, max:20},
    {n:'精灵晶球', kind:'item', id:'mpotion'},
    {n:'收服之心', kind:'skill', id:'catch'},
    {n:'精灵祝福', kind:'fate', min:1, max:1}
  ],
  sekiro:[
    {n:'苇名金', kind:'gold', min:12, max:24},
    {n:'苇名村正', kind:'item', id:'kusanagi'},
    {n:'忍具暗器', kind:'item', id:'potion'},
    {n:'不死残响', kind:'echo', min:1, max:2}
  ],
  hades:[
    {n:'冥币', kind:'gold', min:14, max:26},
    {n:'冥河冲刺', kind:'skill', id:'blitz'},
    {n:'冥界药剂', kind:'item', id:'potion'},
    {n:'亡者回响', kind:'echo', min:1, max:2}
  ],
  guoyun:[
    {n:'国运国库', kind:'gold', min:16, max:28},
    {n:'国运加护', kind:'skill', id:'guoyun'},
    {n:'国运玉玺', kind:'fate', min:1, max:2},
    {n:'龙脉回响', kind:'echo', min:1, max:2}
  ],
  wanzu:[
    {n:'万族战利品', kind:'gold', min:18, max:30},
    {n:'人族气运印', kind:'item', id:'wanzu_seal'},
    {n:'先烈愿力', kind:'echo', min:1, max:3},
    {n:'万族荣光', kind:'fate', min:1, max:1}
  ],
  guimi:[
    {n:'旧城银币', kind:'gold', min:12, max:22},
    {n:'塔罗占卜', kind:'skill', id:'tarot'},
    {n:'神秘药剂', kind:'item', id:'potion'},
    {n:'占卜灵感', kind:'fate', min:1, max:1}
  ],
  honghuang:[
    {n:'洪荒灵石', kind:'gold', min:18, max:30},
    {n:'混沌灵宝', kind:'item', id:'honghuang_ling'},
    {n:'开天遗韵', kind:'echo', min:1, max:3},
    {n:'圣人讲道', kind:'fate', min:1, max:2}
  ],
  zhutian:[
    {n:'万界碎金', kind:'gold', min:14, max:26},
    {n:'诸天穿梭', kind:'skill', id:'zhutian'},
    {n:'界门秘钥', kind:'echo', min:1, max:2},
    {n:'穿梭灵感', kind:'fate', min:1, max:1}
  ],
  genshin:[
    {n:'摩拉', kind:'gold', min:16, max:26},
    {n:'神之眼', kind:'item', id:'vision'},
    {n:'圣遗物', kind:'item', id:'artifacts'},
    {n:'元素结晶', kind:'echo', min:1, max:2}
  ]
};
function worldTreasure(w){ return WORLD_TREASURE[w.id] || []; }
function drawTreasure(w){
  const pool = worldTreasure(w);
  if(!pool.length) return {n:'一枚残响', kind:'gold', min:5, max:12};
  return pool[rand(pool.length)];
}
function grantTreasure(t, w){
  /* 按特色产物类型发奖，已拥有则折算金币 */
  const wName = w? '（'+w.name+'）' : '';
  if(t.kind==='gold'){ let g = t.min + rand(t.max-t.min+1); if(tagSetActive().includes('wealth')) g = Math.round(g*1.25); S.gold += g; return `获得 ${t.n}${wName} —— 金币 +${g}`; }
  if(t.kind==='fate'){ const f = t.min + rand((t.max||t.min)-(t.min)+1); S.fate += f; return `获得 ${t.n}${wName} —— 命运点 +${f}`; }
  if(t.kind==='echo'){ const e = t.min + rand((t.max||t.min)-(t.min)+1); S.echoes += e; return `获得 ${t.n}${wName} —— 回响碎片 +${e}`; }
  if(t.kind==='item'){
    const it = itemById(t.id);
    if(S.items.includes(t.id)){ const g = 12 + rand(8); S.gold += g; return `「${it? it.name : t.n}」已拥有，折换金币 +${g}`; }
    S.items.push(t.id); return `获得 ${t.n}${wName} —— 「${it? it.name : t.n}」已收入背包`;
  }
  if(t.kind==='skill'){
    const sk = skillById(t.id);
    if(S.skillPool.includes(t.id) || S.skills.includes(t.id)){ const g = 14 + rand(10); S.gold += g; return `「${sk? sk.name : t.n}」已习得，折换金币 +${g}`; }
    S.skillPool.push(t.id); return `获得 ${t.n}${wName} —— 习得技能「${sk? sk.name : t.n}」（可在角色面板更换携带）`;
  }
  const g = t.min + rand((t.max||t.min)-t.min+1); S.gold += g; return `获得 ${t.n} —— 金币 +${g}`;
}

/* ---------- 跨世界搜打撤行动 · 箱庭探索 ---------- */
let OP = null;
/* ---------- 外挂选择（万界冒险 · 进入世界前选 1-3 个金手指） ---------- */
function renderBooster(worldId){
  const w = worldById(worldId);
  S.nodeId='booster';
  updateHUD();
  const v=$('view-booster');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">万界冒险 · 目标「${esc(w.name)}」</div>
      <div class="scene-title">选择你的外挂（金手指）</div>
      <div class="scene-tagline">网文主角人人有金手指——你也不例外。挑 1-3 个外挂强化这场冒险，选得越狠，赢得越爽。</div>
      <div class="story">系统提示音在你耳畔响起：\n\n“检测到「${esc(w.name)}」世界入口。穿越者协议已激活——\n\n你可以携带至多 <b>3 个</b> 外挂（金手指）进入该世界，它们将在整场冒险中生效。\n\n野心越大，翻车越狠——慎重。”\n\n（已选 <span id="bx-count">0</span>/3）</div>
      <div class="booster-grid" id="booster-grid"></div>
      <div class="choices">
        <div class="choice" id="bx-go"><span class="c-tag">【出发】</span>携外挂进入「${esc(w.name)}」</div>
        <div class="choice" id="bx-back"><span class="c-tag">【返回】</span>回去再看看别的世界</div>
      </div>
    </div>`;
  showView('booster');
  const grid=$('booster-grid');
  const sel=[];
  EXTERNAL_BUFFS.forEach(b=>{
    const card=document.createElement('div');
    card.className='bcard';
    card.innerHTML=`<div class="b-icon">${b.icon}</div><div class="b-name">${esc(b.name)}</div><div class="b-desc">${esc(b.desc)}</div>`;
    card.onclick=()=>{
      const i=sel.indexOf(b.id);
      if(i>=0){ sel.splice(i,1); card.classList.remove('sel'); }
      else if(sel.length<3){ sel.push(b.id); card.classList.add('sel'); }
      else { $('bx-count').textContent='3（已达上限，先取消一个再选）'; return; }
      $('bx-count').textContent = sel.length;
    };
    grid.appendChild(card);
  });
  $('bx-go').onclick=()=>{ S.externals = sel.slice(); applyExternals(w); };
  $('bx-back').onclick=()=>renderWorlds();
  $('view').scrollTop=0; window.scrollTo({top:0});
}
function applyExternals(w){
  EXTERNAL_BUFFS.forEach(b=>{ if(hasBooster(b.id) && b.apply){ try{ b.apply(); }catch(e){} } });
  updateHUD();
  startOperation(w.id);
}

function renderWorlds(){
  S.nodeId='worlds';
  updateHUD();
  const v=$('view-worlds');
  const done = S.worldsCleared.length;
  let html = `<div class="panel">
    <div class="scene-chap">万界冒险 · 第 ${S.run} 周目</div>
    <div class="scene-title">万界冒险 · 世界名录</div>
    <div class="scene-tagline">每一个世界，都是一座藏着故事的箱庭。选一个世界，携外挂进入，去冒险、去搜刮、去征服。</div>
    <div class="story">黑塔帮挖通了通往「故事残响」世界的通道——小说、游戏、传说，什么都有。空岛、江湖、仙山、海沟、深空、旷野、圣巢……\n\n新规矩：<b>每个世界都是敞开的箱庭</b>。进入前可以挑选 <b>1-3 个外挂（金手指）</b>强化冒险；进入后补给满状态，想搜几处搜几处——搜到特色产物、金币、药剂，或者惊动守卫打一架，全凭手气。\n\n搜得越深，世界越凶，可收获也越肥——每个世界有探索上限（低危 8 次、中危 10 次、高危 12 次），搜到极限自动撤离，收益几乎全数带回家。见好就收，快乐加倍。</div>
    <div class="world-grid">`;
  WORLDS.forEach(w=>{
    const locked = done < w.unlock;
    const cleared = S.worldsCleared.includes(w.id);
    const diffTxt = ['','低危','中危','高危'][w.diff];
    const diffCls = 'diff-'+w.diff;
    html += `<div class="wcard ${locked?'locked':''}" data-id="${w.id}">
      ${cleared?'<div class="w-done">✓ 已征服</div>':'<div class="w-diff '+diffCls+'">'+diffTxt+'</div>'}
      <div class="w-style">${esc(w.style)}</div>
      <div class="w-name">${esc(w.name)}</div>
      <div class="w-desc">${esc(w.desc)}</div>
      ${w.special? `<div class="w-special">${esc(w.special)}</div>`:''}
      <div class="w-reward">${locked? '🔒 需先征服 '+w.unlock+' 个世界':'首次征服：'+esc(w.reward.name)+(w.mate? ' + 强力队友「'+esc((teammateById(w.mate)||{}).name||w.mate)+'」':'')+'<br>探索上限 '+ (6+w.diff*2) +' 次'}</div>
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="worlds-back"><span class="c-tag">【返回】</span>返回万界冒险枢纽</div>
    </div></div>`;
  v.innerHTML = html;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  document.querySelectorAll('.wcard').forEach(cd=>{
    cd.onclick=()=>{
      const w=worldById(cd.dataset.id);
      if(S.worldsCleared.length < w.unlock) return;
      renderWorldIntro(w.id);
    };
  });
  $('worlds-back').onclick=()=>renderHub();
}

/* ---------- 世界入场（入场剧情 + 特色玩法 → 选外挂进入） ---------- */
function renderWorldIntro(wid){
  const w = worldById(wid) || WORLDS[0];
  S._worldEntered = true;
  S.nodeId='worldintro';
  updateHUD();
  const v=$('view-worlds');
  const diffTxt = ['','低危','中危','高危'][w.diff];
  const diffCls = 'diff-'+w.diff;
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">万界冒险 · 目标世界</div>
      <div class="scene-title">${esc(w.name)}</div>
      <div class="scene-tagline">${esc(w.style)} ｜ <span class="${diffCls}">${diffTxt}</span> ｜ 探索上限 ${6+w.diff*2} 次</div>
      <div class="story">${fillText(w.intro || w.desc)}</div>
      <div class="notice">${esc(w.special||'')}</div>
      <div class="notice" style="color:#7fe0d0">首通奖励：${esc(w.reward.name)}${w.mate? ' + 强力队友「'+esc((teammateById(w.mate)||{}).name||w.mate)+'」':''}</div>
      <div class="choices">
        <div class="choice" id="wi-surv"><span class="c-tag">【生存】</span>在「${esc(w.name)}」活下去 · 自由生存，无主线束缚，随时归隐结算</div>
        <div class="choice" id="ws-story"><span class="c-tag">${(S.storyDone||[]).indexOf(w.id)>=0?'【重游】':'【剧情】'}</span>${(S.storyDone||[]).indexOf(w.id)>=0?'剧情已通关 · 重新体验该世界剧情':'深入剧情 · 体验该世界命运线'}</div>
        <div class="choice" id="wi-go"><span class="c-tag">【进入】</span>选择外挂 · 进入「${esc(w.name)}」</div>
        <div class="choice" id="wi-back"><span class="c-tag">【返回】</span>看看别的世界</div>
      </div>
    </div>`;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  const _wsBtn=$('ws-story'); if(_wsBtn) _wsBtn.onclick=()=>renderWorldStory(w.id);
  $('wi-surv').onclick=()=>survStart(w.id);
  if(S._survMsg){ const _m=$('view-worlds'); if(_m){ _m.innerHTML='<div class=panel><div class=scene-title>生存结算</div><div class=story>'+esc(S._survMsg)+'</div><div class=choices><div class=choice id=sv-ok><span class=c-tag>【确定】</span>回到世界入口</div></div></div>'; showView('worlds'); const _b=$('sv-ok'); if(_b)_b.onclick=()=>{S._survMsg=null;renderWorldIntro(w.id);}; return; } }
  $('wi-go').onclick=()=>renderBooster(w.id);
  $('wi-back').onclick=()=>renderWorlds();
}


/* ---------- 世界剧情线系统（每个世界 3-4 幕完整剧情 + 特色判定/奖励） ---------- */
function wsTraitOf(tag){
  if(!tag) return null;
  const g='善义和诚谦承醒悟', b='战强夺救闯劫武雷盾', w='巧谋潜析演棋联换付稳拓';
  if(g.indexOf(tag)>=0) return 'good';
  if(b.indexOf(tag)>=0) return 'brave';
  if(w.indexOf(tag)>=0) return 'wise';
  if('莽狂赌偷盗猎捞易'.indexOf(tag)>=0) return 'wild';
  return null;
}
function wsResetVars(wid){ if(!S.wsVars) S.wsVars={}; S.wsVars[wid]={good:0,brave:0,wise:0,wild:0,last:''}; }
function wsTopTrait(wid){
  const v=(S.wsVars&&S.wsVars[wid])||{good:0,brave:0,wise:0,wild:0};
  let top='good', mx=v.good;
  [['brave',v.brave],['wise',v.wise],['wild',v.wild]].forEach(function(e){
    if(e[1]>mx){ top=e[0]; mx=e[1]; }
  });
  return mx>0?top:null;
}
function wsCausalLine(wid, idx){
  const top=wsTopTrait(wid); if(!top) return '';
  const s={
    good:'你以善待人，名声像风一样先你一步传开——有人为你铺路，也有人记住了你的脸。',
    brave:'你的勇名在前方炸响，守卫们握紧了武器——敬你是条硬汉，也防着你三分。',
    wise:'你的筹谋无声落子，暗处的眼睛已经开始留意你的一举一动。',
    wild:'你手快心野，巡卫与商人已经盯上了你这张不守规矩的新面孔。'
  };
  const s2={
    good:'这一路，你始终没忘为何而来——人心所向，比什么都珍贵。',
    brave:'到了这一步，你已经没了退路，也从不打算退——刀在手，心就定。',
    wise:'真相越近，你越冷静——每一步都踩在算计好的位置上。',
    wild:'局势越是危险，你越是兴奋——这就是你要的冒险。'
  };
  return (idx<=1?s:s2)[top];
}
function renderWorldStory(wid){
  S.nodeId = 'worldstory:'+wid;
  updateHUD();
  const w = worldById(wid) || WORLDS[0];
  const st = WORLD_STORIES[wid];
  if(!st) return renderWorldIntro(wid);
  if(!S.worldStory) S.worldStory = {};
  const idx = S.worldStory[wid] || 0;
  if(idx===0) wsResetVars(wid);
  const step = st.steps[idx];
  const v = $('view-worlds');
  const optsHtml = step.opts.map((o,i)=>
    `<div class="choice" id="wso-${i}"><span class="c-tag">【${esc(o.tag||'选择')}】</span>${esc(o.text)}</div>`
  ).join('');
  const msg = S.lastWsMsg || '';
  const causal = (idx>0 && idx<st.steps.length-1) ? wsCausalLine(wid, idx) : '';
  const vv = (S.wsVars&&S.wsVars[wid])||{good:0,brave:0,wise:0,wild:0};
  const bar = '善'+'▮'.repeat(Math.min(3,vv.good))+'·勇'+'▮'.repeat(Math.min(3,vv.brave))+'·谋'+'▮'.repeat(Math.min(3,vv.wise))+'·狂'+'▮'.repeat(Math.min(3,vv.wild));
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">${esc(st.name)} · 世界剧情（${esc(st.src||'')}）</div>
      <div class="scene-title">${esc(step.t)}</div>
      <div class="story">${esc(step.text)}${causal?'\n\n——'+esc(causal):''}</div>
      ${msg?`<div class="notice" style="color:#ffd777">${esc(msg)}</div>`:''}
      <div class="choices">${optsHtml}</div>
      <div class="hint" style="color:#889;margin-top:10px">第 ${idx+1}/${st.steps.length} 幕 ｜ 倾向：${bar} ｜ 判定基于属性（属性×2+1d100 对比 DC），你的每一个选择都会影响最终结局 ｜ 已完成：${(S.storyDone||[]).indexOf(wid)>=0?'是':'否'}</div>
    </div>`;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  step.opts.forEach((o,i)=>{ const b=$('wso-'+i); if(b) b.onclick=()=>wsChoose(wid,i); });
}
function wsChoose(wid, i){
  const st = WORLD_STORIES[wid]; if(!st) return;
  if(!S.worldStory) S.worldStory = {};
  const idx = S.worldStory[wid] || 0;
  const step = st.steps[Math.min(idx, st.steps.length-1)];
  const opt = step.opts[i]; if(!opt) return;
  let msg = opt.log || '你做出了选择。';
  const _voice = voiceById(S.voice);
  // 倾向累积
  const tr = opt.trait || wsTraitOf(opt.tag);
  if(tr){
    if(!S.wsVars) S.wsVars={};
    if(!S.wsVars[wid]) S.wsVars[wid]={good:0,brave:0,wise:0,wild:0,last:''};
    S.wsVars[wid][tr]+=1; S.wsVars[wid].last=tr;
    if(_voice && _voice.trait===tr){ S.wsVars[wid][tr]+=1; msg += '\n【'+_voice.q+'】推了你一把：'+({good:'善',brave:'勇',wise:'谋',wild:'狂'})[tr]+' 再 +1'; }
    msg += '（剧情倾向：'+({good:'善',brave:'勇',wise:'谋',wild:'狂'})[tr]+' +1）';
  }
  if(opt.check){
    let s = S.stats[opt.check.stat]||0; let dc = opt.check.dc;
    const roll = Math.floor(_rngNext()*100)+1;
    if(_voice && _voice.attr===opt.check.stat){ s += _voice.vbonus||0; msg += '\n【'+_voice.q+'】'+_voice.line+'（检定加成 +'+(_voice.vbonus||0)+'）'; }
    if(_voice && _voice.critN) dc = Math.max(1, dc - _voice.critN);
    const pass = (s*2 + roll) >= dc;
    const branch = pass ? opt.check.ok : opt.check.bad;
    if(branch.fx) wsApplyFx(wid, branch.fx);
    msg = (pass?'【判定通过】':'【判定失败】') + '（'+opt.check.stat.toUpperCase()+' '+s+' · 检定 '+roll+' / DC '+dc+'）' + (branch.log||opt.log||'') + (tr?('（倾向：'+({good:'善',brave:'勇',wise:'谋',wild:'狂'})[tr]+' +1）'):'');
  }
  if(opt.fx) wsApplyFx(wid, opt.fx);
  if(opt.done){ S.lastWsMsg = msg; finishWorldStory(wid, opt.done); return; }
  const nidx = (opt.next!=null) ? opt.next : idx+1;
  if(nidx >= st.steps.length){ S.lastWsMsg = msg; finishWorldStory(wid, '剧情落幕，你带着这一路的收获继续前行。'); return; }
  S.worldStory[wid] = nidx;
  S.lastWsMsg = msg;
  renderWorldStory(wid);
}
function wsApplyFx(wid, fx){
  if(!fx) return;
  fx.forEach(function(e){
    const t = e[0], n = e[1];
    if(t==='gold'){ S.gold = Math.max(0, S.gold + n); }
    else if(t==='xp'){ gainXp(n); }
    else if(t==='fate'){ S.fate = Math.max(0, S.fate + n); }
    else if(t==='echo'){ S.echoes = Math.max(0, S.echoes + n); }
    else if(t==='hp'){ S.hp = Math.max(1, Math.min(S.maxHp, S.hp + n)); }
    else if(t==='mp'){ S.mp = Math.max(0, Math.min(S.maxMp, S.mp + n)); }
  });
}
function finishWorldStory(wid, msg){
  const w = worldById(wid) || WORLDS[0];
  if(!S.storyDone) S.storyDone = [];
  if(S.storyDone.indexOf(wid)<0) S.storyDone.push(wid);
  const bonusGold = 60 + (w.diff||1)*40;
  const bonusXp = 60 + (w.diff||1)*30;
  S.gold += bonusGold; gainXp(bonusXp);
  S.fate = (S.fate||0)+1;
  S.echoes = (S.echoes||0)+2; saveSave();
  const _tf = grantBreakthroughTag()||'';
  const _vFin = voiceById(S.voice);
  if(_vFin && _vFin.echoFx){ S.echoes = (S.echoes||0) + _vFin.echoFx; }
  // 多结局结算：按倾向匹配
  const st = WORLD_STORIES[wid];
  const top = wsTopTrait(wid);
  let endTitle='幕落', endText=msg, endNote='';
  if(st && st.endings && top && st.endings[top]){
    const eg = st.endings[top];
    endTitle = eg.t; endText = eg.text;
    if(eg.fx){ wsApplyFx(wid, eg.fx); }
    endNote = '结局·'+({good:'善',brave:'勇',wise:'谋',wild:'狂'})[top]+' ｜ 剧情奖励已结算';
  }
  function wsSunnyLine(tp){
    const L = {
      good:'【光之回响】旅程的终点是光。你回望来路——每一份善意都开了花，伙伴们笑着站在你身边。这个故事，是暖的。',
      brave:'【光之回响】风还在吹，路还在脚下。你握紧剑，朝下一个世界迈步——热血不凉，冒险不止。',
      wise:'【光之回响】迷雾散尽，前路清明。你用智慧接住了命运的骰子——原来答案，一直都在你心里。',
      wild:'【光之回响】没有谁规定王座的样子。你以自己的方式赢下这一局，天地大笑，与你击掌——做自己，最畅快。'
    };
    return L[tp] || '【光之回响】故事结束，但冒险还长。每一次选择，都让回响之城的光，更亮一分。';
  }
  const cleared = (S.worldsCleared||[]).indexOf(wid)>=0;
  const v = $('view-worlds');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">${esc(w.name)} · 剧情完结</div>
      <div class="scene-title">${esc(endTitle)}</div>
      <div class="story">${esc(endText)}</div>
      <div class="story" style="color:var(--gold);margin-top:8px">${wsSunnyLine(top)}</div>
      <div class="notice" style="color:#7fe0d0">${endNote?esc(endNote):''} ｜ 基础奖励：${bonusGold} 金币 · ${bonusXp} 经验 · 命运点 +1 · 回响碎片 +2 · 觉醒词条：${_tf}</div>
      <div class="hint" style="color:#889;margin-top:10px">该世界${cleared?'已通关':'尚未通关'} ｜ 换了选择，结局也会变——重游可再刷不同结局</div>
      <div class="choices">
        <div class="choice" id="wse-back"><span class="c-tag">【返回】</span>回到世界介绍</div>
        <div class="choice" id="wse-enter"><span class="c-tag">【进入】</span>选择外挂 · 进入该世界</div>
      </div>
    </div>`;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  $('wse-back').onclick=function(){ renderWorldIntro(wid); };
  $('wse-enter').onclick=function(){ renderBooster(wid); };
  saveSave();
}
function wsCanReplay(wid){ return (S.storyDone||[]).indexOf(wid)>=0; }

/* ---------- 世界模拟器（搜打撤 · 刷资源 / 练手的沙盒） ---------- */

/* ============================================================
   AI 剧情模式 —— 自由输入 · 动态叙事（本地引擎 + 可选远程 LLM）
   ============================================================ */
const AI_META = {"sky": {"name": "浮空群岛", "style": "空岛仙侠", "stages": ["风之回廊", "雷池之底", "风语者王座"], "mood": ["风鸣如潮", "雷光炸裂", "云海翻涌"]}, "wuxia": {"name": "快活林黑市", "style": "武侠江湖", "stages": ["黑市门口", "赌坊深巷", "快活王密室"], "mood": ["刀光剑影", "骰声暗涌", "杀机四伏"]}, "xianxia": {"name": "青云剑宗遗迹", "style": "修仙仙侠", "stages": ["剑冢", "问剑碑", "守剑魂"], "mood": ["剑气如虹", "剑鸣低回", "灵雾弥漫"]}, "ocean": {"name": "深渊海沟", "style": "海洋克苏鲁", "stages": ["深海裂隙", "沉船祭坛", "深渊之眼"], "mood": ["洋流低语", "水压如狱", "幽蓝微光"]}, "apoc": {"name": "辐射废墟", "style": "末世废土", "stages": ["废土边缘", "辐射井底", "旧纪元核心"], "mood": ["焦土生烟", "辐射嗡鸣", "风沙扑面"]}, "fantasy": {"name": "巨龙巢穴", "style": "西幻龙族", "stages": ["龙穴入口", "龙之巢心", "龙之契约"], "mood": ["龙息灼热", "鳞片生辉", "财宝生光"]}, "sci": {"name": "深空站", "style": "科幻星域", "stages": ["失重闸门", "外星信号源", "深空站之心"], "mood": ["星光凝滞", "电流噼啪", "AI低语"]}, "inf": {"name": "副本中枢", "style": "无限流", "stages": ["副本之门", "副本核心区", "中枢之眼"], "mood": ["空间扭曲", "能量乱流", "血光隐现"]}, "zelda": {"name": "旷野神域", "style": "致敬塞尔达", "stages": ["复苏神庙", "英杰残响", "神兽核心"], "mood": ["瘴气弥漫", "神庙幽光", "神兽轰鸣"]}, "hollow": {"name": "圣巢深渊", "style": "致敬空洞骑士", "stages": ["地底虫巢", "白后残响", "深渊回响"], "mood": ["虫鸣低语", "骨钉寒光", "虚空无声"]}, "elden": {"name": "交界之地", "style": "致敬艾尔登法环", "stages": ["黄金树影", "赐福指引", "交界之王座"], "mood": ["黄金辉光", "重力压迫", "律法低鸣"]}, "pet": {"name": "精灵大陆", "style": "致敬宝可梦", "stages": ["精灵学院", "传说精灵森林", "精灵王座"], "mood": ["精灵嬉闹", "藤蔓低垂", "掌声雷动"]}, "sekiro": {"name": "苇名国", "style": "致敬只狼", "stages": ["苇名城下", "少主之托", "剑圣试炼"], "mood": ["樱落如血", "刀锋映月", "战鼓沉沉"]}, "hades": {"name": "冥界试炼", "style": "致敬哈迪斯", "stages": ["冥河渡口", "诸神恩赐", "死神赌约"], "mood": ["冥河滔滔", "神光垂落", "镰影森然"]}, "guoyun": {"name": "国运战场", "style": "国运流", "stages": ["国运祭坛", "气运抽卡", "国运之终"], "mood": ["山河变色", "气运翻涌", "战旗猎猎"]}, "wanzu": {"name": "万族战场", "style": "万族流", "stages": ["万族烽火", "异族使节", "万族之劫"], "mood": ["号角连天", "血染荒原", "烽烟四起"]}, "guimi": {"name": "诡秘之都", "style": "致敬诡秘之主", "stages": ["雾都旧城", "非凡序列", "愚者低语"], "mood": ["煤气灯影", "魔药微光", "低语回响"]}, "honghuang": {"name": "洪荒古界", "style": "洪荒流", "stages": ["混沌初开", "量劫因果", "问道圣人"], "mood": ["紫气东来", "量劫翻涌", "大道苍茫"]}, "zhutian": {"name": "诸天万界", "style": "诸天流", "stages": ["万界枢纽", "域外天魔", "诸天之主"], "mood": ["光流交汇", "世界碎片", "星辰低语"]}, "genshin": {"name": "提瓦特大陆", "style": "致敬原神", "stages": ["蒙德风起地", "深渊教团", "元素共鸣"], "mood": ["蒲公英飞", "元素流转", "七国回声"]}, "free": {"name": "自由梦境", "style": "无限叙事", "stages": ["空白之地", "光门之后", "命运岔路"], "mood": ["虚无缥缈", "光晕流转", "命运低语"]}};

function aiStart(wid){
  if(!AI_META[wid]) wid='free';
  S.ai={on:true, world:wid, stage:0, log:[], mem:{}, turns:0};
  const meta=AI_META[wid];
  const intro=(wid!=='free' && WORLD_STORIES[wid] && WORLD_STORIES[wid].intro)
    ? WORLD_STORIES[wid].intro
    : '你在一片空白中醒来，只有远方的光。输入「行动：……」开始你的故事。';
  S.ai.log.push({role:'ai', text:intro+'\n\n（场景：'+meta.name+' · 阶段一：'+meta.stages[0]+'）'});
  renderAI();
}
function renderAI(){
  if(!S.ai) S.ai={on:false,world:'free',stage:0,log:[],mem:{},turns:0};
  S.nodeId='ai'; S._returnNode=null;
  autoSave(); updateHUD();
  const v=$('view-ai');
  const meta=AI_META[S.ai.world]||AI_META.free;
  const api=S.aiApi||{};
  const onLLM = !!(api.key && api.endpoint);
  const rows=(S.ai.log||[]).map(l=>{
    if(l.role==='me') return '<div class="ai-line me"><span class="ai-who">你</span>'+esc(l.text)+'</div>';
    return '<div class="ai-line ai"><span class="ai-who">AI · 叙事</span>'+esc(l.text).replace(/\n/g,'<br>')+'</div>';
  }).join('');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">AI 剧情模式 · ${esc(meta.name)}（${esc(meta.style)}）</div>
      <div class="scene-title">自由叙事 · 你的故事由你书写</div>
      <div class="scene-tagline">没有固定选项。输入你想做的任何事——「行动：……」「说：……」「剧情：……」「看：……」，叙事实时回应。你偷过的东西会被记住，你救下的人会回来报恩。</div>
      <div class="ai-topbar">
        <button data-action="aiWorldPick">🌏 更换场景</button>
        <button data-action="aiToggleSet">${onLLM?'⚡ 已接远程 AI':'🤖 本地引擎'}</button>
        <button data-action="aiReset">◀ 返回枢纽</button>
      </div>
      <div id="ai-set" class="ai-set" style="display:none"></div>
      <div id="ai-scenepick" class="ai-set" style="display:none"></div>
      <div class="ai-prog">场景阶段：${esc(meta.stages[Math.min(S.ai.stage||0,2)])} ${S.ai.stage>=2?'（已到末章，继续行动可通关）':''} ｜ 本局记忆：${(S.ai.mem&&Object.keys(S.ai.mem).length||0)} 条 ｜ 回合 ${S.ai.turns||0}</div>
      <div class="ai-log">${rows||'<div class="ai-line ai"><span class="ai-who">AI · 叙事</span>选择一个场景，开始你的自由冒险。</div>'}</div>
      <div class="ai-inputrow">
        <input id="ai-in" class="ai-in" placeholder="输入行动 / 说 / 剧情 / 看…… 例：调查那座雕像 / 对守卫说：放我进去" onkeydown="if(event.key==='Enter')aiSubmit()">
        <button data-action="aiSubmit">行动</button>
      </div>
      <div class="ai-quick">
        <button data-action="aiQuick" data-args='["调查周围"]'>🔍 调查</button>
        <button data-action="aiQuick" data-args='["向前探索"]'>➡ 前进</button>
        <button data-action="aiQuick" data-args='["攻击眼前的敌人"]'>⚔ 战斗</button>
        <button data-action="aiQuick" data-args='["和遇到的NPC交谈"]'>💬 交谈</button>
        <button data-action="aiQuick" data-args='["搜刮战利品"]'>💰 搜刮</button>
        <button data-action="aiQuick" data-args='["观察远处"]'>👁 看</button>
      </div>
      <div class="hint">提示：输入越具体，叙事越精彩。每次行动都会结算收益与风险，探索到底可通关本场景（首通 +2 命运点）。没接远程 AI 时由本地引擎驱动，完全离线可用。</div>
    </div>`;
  showView('ai');
}
function aiToggleSet(){
  const box=$('ai-set'); if(box.style.display==='none'){ box.style.display='block'; }
  const api=S.aiApi||{};
  box.innerHTML = `
    <h3>AI 引擎设置</h3>
    <p style="margin:0 0 6px;font-size:13px;color:#bbb">本地引擎无需配置，开箱即玩。想接入真实 AI 获得真正的无限剧情？填写任一 OpenAI 兼容接口（endpoint + key + 模型）：</p>
    <label>接口地址 endpoint</label>
    <input id="ai-ep" value="${esc(api.endpoint||'')}" placeholder="https://api.openai.com/v1">
    <label>API Key</label>
    <input id="ai-key" type="password" value="${esc(api.key||'')}" placeholder="sk-...">
    <label>模型</label>
    <input id="ai-model" value="${esc(api.model||'gpt-4o-mini')}" placeholder="gpt-4o-mini">
    <button data-action="aiSaveSet">保存设置</button>
    <button data-action="aiToggleSet">收起</button>
    <p class="hint">Key 只保存在你本机浏览器 localStorage，请求直接发往你填写的接口，不上传任何服务器。请求失败会自动切回本地引擎。</p>`;
}
function aiSaveSet(){
  const ep=$('ai-ep').value.trim(), key=$('ai-key').value.trim(), model=$('ai-model').value.trim();
  if(ep||key){ S.aiApi={endpoint:ep,key:key,model:model||'gpt-4o-mini'}; }
  else { S.aiApi=null; }
  saveSave(); renderAI();
}
function aiWorldPick(){
  const box=$('ai-scenepick');
  const list=Object.keys(AI_META).map(k=>{
    const m=AI_META[k];
    return '<div class="ai-witem" data-action="aiStart" data-args=\''+JSON.stringify([k])+'\'><b>'+esc(m.name)+'</b><span>'+esc(m.style)+' · '+(S.aiCleared&&S.aiCleared.indexOf(k)>=0?'已通关':'未通关')+'</span></div>';
  }).join('');
  box.innerHTML='<h3>选择叙事场景（21 个）</h3><div class="ai-wlist">'+list+'</div><button data-action="aiWorldPickHide">收起</button>';
  box.style.display = box.style.display==='none'?'block':'none';
}
function aiWorldPickHide(){ $('ai-scenepick').style.display='none'; }
function aiReset(){
  S.ai.on=false; S._returnNode='hub'; renderHub();
}
function aiQuick(cmd){ aiSubmitStr(cmd); }
async function aiSubmit(){ const el=$('ai-in'); aiSubmitStr(el.value); }
async function aiSubmitStr(raw){
  if(!S.ai.on) return;
  const text=String(raw||'').trim(); if(!text) return;
  S.ai.turns=(S.ai.turns||0)+1;
  S.ai.log.push({role:'me', text:text});
  const api=S.aiApi;
  const useLLM = !!(api && api.key && api.endpoint);
  if(useLLM){
    S.ai.log.push({role:'ai', text:'（AI 叙事思考中……）'});
    renderAI();
    try{
      const t=await aiLLM(text);
      S.ai.log[S.ai.log.length-1]={role:'ai', text:t};
    }catch(e){
      S.ai.log[S.ai.log.length-1]={role:'ai', text:'（远程 AI 连接失败，已切换本地引擎）'};
      const r=aiLocal(text);
      if(r&&r.text) S.ai.log.push({role:'ai', text:r.text});
      aiApply(r);
    }
  }else{
    const r=aiLocal(text);
    if(r&&r.text) S.ai.log.push({role:'ai', text:r.text});
    aiApply(r);
  }
  autoSave(); updateHUD(); renderAI();
  if(S.hp<=0){ S.hp=0; renderDeath(); }
}
function aiLLMPrompt(){
  const meta=AI_META[S.ai.world]||AI_META.free;
  const w = S.ai.world==='free'?null:worldById(S.ai.world);
  let sp='你是《赢赢赢，骰子中间窜窜窜之文游大冒险》的 AI 叙事主持（DM），用简体中文、第二人称（你）写 3-5 句沉浸式叙事推进剧情，结尾给 1-3 个建议动作（用【】括起来）。';
  sp+='当前场景：'+meta.name+'（'+meta.style+'），叙事阶段：'+meta.stages[Math.min(S.ai.stage||0,2)]+'。';
  if(w){ sp+='场景特色：'+w.special+'；可能遭遇的敌人：'+(ENEMIES[w.enemy]?ENEMIES[w.enemy].name:w.enemy)+'；当地特产：'+w.loot+'；剧情背景：'+(WORLD_STORIES[w.id]?WORLD_STORIES[w.id].intro:'')+'。'; }
  sp+='玩家状态：生命 '+S.hp+'/'+S.maxHp+'、法力 '+S.mp+'/'+S.maxMp+'、金币 '+S.gold+'、命运点 '+S.fate+'、属性 '+JSON.stringify(S.stats)+'。';
  sp+='规则：接受玩家任何合理指令（行动/说话/剧情/观察），有起承转合；不要替玩家做决定；危险与收益并存；三阶段推进后给本场景一个结局。';
  return sp;
}
async function aiLLM(raw){
  const api=S.aiApi;
  const url=(api.endpoint||'').replace(/\/+$/,'')+'/chat/completions';
  const hist=(S.ai.log||[]).slice(-24).map(l=>({role:l.role==='me'?'user':'assistant', content:l.text}));
  const res=await fetch(url,{
    method:'POST',
    headers:{'Content-Type':'application/json','Authorization':'Bearer '+(api.key||'')},
    body:JSON.stringify({model:api.model||'gpt-4o-mini', messages:[{role:'system',content:aiLLMPrompt()}].concat(hist)})
  });
  if(!res.ok) throw new Error('HTTP '+res.status);
  const j=await res.json();
  const c=j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;
  return c||'（AI 没有回应，试试换个说法。）';
}
function aiApply(r){
  if(!r) return;
  if(r.gold) S.gold=Math.max(0,S.gold+r.gold);
  if(r.xp) gainXp(r.xp);
  if(r.fate) S.fate=(S.fate||0)+r.fate;
  if(r.hp) S.hp=Math.min(S.maxHp,S.hp+r.hp);
  if(r.mp) S.mp=Math.min(S.maxMp,S.mp+r.mp);
  if(r.dmg) S.hp=Math.max(0,S.hp-r.dmg);
  if(r.progress) S.ai.stage=Math.min(2,(S.ai.stage||0)+r.progress);
  if(r.stolen) S.ai.mem.stolen=true;
  if(r.saved) S.ai.mem.saved=true;
  if(r.item) S.ai.mem.items=(S.ai.mem.items||0)+r.item;
  if(r.fight) S.ai.mem.fights=(S.ai.mem.fights||0)+1;
  if(r.win) S.ai.mem.wins=(S.ai.mem.wins||0)+1;
  if(r.clear && S.aiCleared.indexOf(S.ai.world)<0){ S.aiCleared.push(S.ai.world); S.fate=(S.fate||0)+r.fate||0; }
}
function aiIntent(raw){
  const m=String(raw||'').match(/^(行动|do|说|say|剧情|story|看|see)\s*[:：]?\s*(.*)$/i);
  if(m){ const pre=m[1].toLowerCase(), t=m[2];
    if(pre==='行动'||pre==='do') return {type:'do',t};
    if(pre==='说'||pre==='say') return {type:'say',t};
    if(pre==='剧情'||pre==='story') return {type:'story',t};
    if(pre==='看'||pre==='see') return {type:'see',t};
  }
  const t=String(raw||'');
  if(/(逃|跑|撤|躲|溜|离开|撤离|撤退)/.test(t)) return {type:'flee',t};
  if(/(偷|潜|偷袭|暗杀|窃|摸走)/.test(t)) return {type:'steal',t};
  if(/(攻击|打|杀|砍|战|战斗|揍|猎杀|放技能|释放)/.test(t)) return {type:'attack',t};
  if(/(去|走向|进入|探索|前进|搜索|前往|闯|推门|开门|迈步|深入)/.test(t)) return {type:'move',t};
  if(/(看|观察|检查|查看|调查|环顾|望|审视|打量|搜索|侦测)/.test(t)) return {type:'look',t};
  if(/(问|交谈|询问|对话|和|跟|找|打听|聊聊|求|拜见|喊)/.test(t) && !/(杀|打|抢|偷)/.test(t)) return {type:'talk',t};
  if(/(捡|拿|搜刮|拾取|取走|摸尸|搜身|收刮|搬)/.test(t)) return {type:'take',t};
  if(/(喝|吃|用|使用|装备|施展|念咒|喝药|服药|拿药)/.test(t)) return {type:'use',t};
  return {type:'do',t};
}
function aiRoll(stat,dc){
  const st=S.stats[stat]||0;
  const d=Math.floor(_rngNext()*100)+1;
  const total=st*2+d;
  const grade=total>=dc+30?'great':(total>=dc?'pass':(total>=dc-20?'fail':'fumble'));
  return {total:d, grade};
}
function aiLocal(raw){
  const meta=AI_META[S.ai.world]||AI_META.free;
  const w=S.ai.world==='free'?null:worldById(S.ai.world);
  const stage=Math.min(S.ai.stage||0,2);
  const stageName=meta.stages[stage];
  const enemy=w?w.enemy:'未知存在';
  const loot=w?w.loot:'未知宝物';
  const special=w?w.special:'无限可能';
  const mem=S.ai.mem||{};
  const rnd=a=>a[Math.floor(_rngNext()*a.length)];
  const it=aiIntent(raw);
  if(mem.stolen && _rngNext()<0.15 && (it.type==='move'||it.type==='look'||it.type==='do'||it.type==='take')){
    return {text:'你刚动手，一声唿哨炸开'+rnd(['寂静','喧闹','暮色'])+'——「站住！就是那个偷了货的小子！」守卫竟一眼认出了你。偷过的东西，迟早是要还的。',dmg:6,xp:4};
  }
  if(mem.saved && _rngNext()<0.12 && (it.type==='move'||it.type==='do'||it.type==='look')){
    return {text:'一个身影从暗处闪出，把一包东西塞进你手里：「那天你救了我一命，这个你拿着。」——善缘结善果。',gold:8,xp:3,hp:10,saved:false};
  }
  switch(it.type){
    case 'move': return aiL_move(meta,w,stage,stageName,enemy,special,rnd,it.t);
    case 'look': return aiL_look(meta,w,stage,stageName,loot,enemy,rnd,it.t);
    case 'talk': return aiL_talk(meta,w,stage,stageName,special,rnd,it.t);
    case 'attack': return aiL_attack(meta,w,stage,stageName,enemy,rnd,it.t);
    case 'steal': return aiL_steal(meta,w,stage,stageName,rnd,it.t);
    case 'take': return aiL_take(meta,w,stage,stageName,loot,rnd,it.t);
    case 'use': return aiL_use(meta,w,stage,stageName,rnd,it.t);
    case 'flee': return aiL_flee(meta,w,stage,stageName,rnd,it.t);
    case 'say': return aiL_say(meta,w,stage,stageName,special,rnd,it.t);
    case 'story': case 'see': case 'do':
    default: return aiL_do(meta,w,stage,stageName,enemy,loot,special,rnd,it.t);
  }
}
function aiL_move(meta,w,stage,stageName,enemy,special,rnd,t){
  const r=aiRoll('per',60);
  if(stage>=2 && r.grade!=='fumble'){
    return aiFinish(meta,w);
  }
  if(r.grade==='great'||r.grade==='pass'){
    if(_rngNext()<0.6){
      const next=Math.min(2,stage+1);
      const txt=r.grade==='great'
        ? rnd(['你循着'+meta.mood[stage]+'一路向前，拨开迷雾，前方豁然开朗——已踏入「'+meta.stages[next]+'」。','脚下'+meta.mood[stage]+'，你走得极稳，一条前人留下的路标把你引向「'+meta.stages[next]+'」。'])
        : rnd(['你谨慎前行，穿过重重障碍，抵达了「'+meta.stages[next]+'」。','绕过了几处险地，你终于摸到了「'+meta.stages[next]+'」的入口。']);
      return {text:txt, progress:1, xp:6, gold:4};
    }
    return {text:rnd(['你稳步前行，'+meta.mood[stage]+'中一切如常。','你向前推进了一段路，'+rnd(['发现了新的线索','听见了远处'+enemy+'的动静','脚印通向更深处'])+'。']), xp:3};
  }
  return {text:rnd(['你冒进了一步，脚下'+rnd(['一滑','一软','一陷'])+'，'+meta.mood[stage]+'中传来危险的声响，你只得退回。','前路被'+rnd(['落石','荆棘','机关'])+'挡住，你撞了个灰头土脸。']), dmg:4, xp:1};
}
function aiL_look(meta,w,stage,stageName,loot,enemy,rnd,t){
  const r=aiRoll('per',55);
  if(r.grade==='great'||r.grade==='pass'){
    const finds=rnd([
      '你凑近细看，在'+rnd(['墙缝','石板下','残骸中'])+'发现一包'+loot+'！',
      '你的目光扫过'+stageName+'，捕捉到'+enemy+'留下的'+rnd(['爪痕','足迹','标记'])+'，循迹必有所获。',
      '你敏锐地察觉到'+rnd(['一处暗门','一道机关','一个隐秘夹层'])+'——这正是'+special+'的线索。'
    ]);
    return {text:finds+'（感知检定成功）', gold:6, xp:5, hp:6};
  }
  return {text:rnd(['你看了半天，'+meta.mood[stage]+'里什么异常都没有。','视线被'+rnd(['雾气','阴影','乱石'])+'挡住，你看不真切。']), xp:1};
}
function aiL_talk(meta,w,stage,stageName,special,rnd,t){
  const r=aiRoll('cha',55);
  if(r.grade==='great'||r.grade==='pass'){
    const info=r.grade==='great'
      ? rnd(['对方被你的人格魅力折服，压低声音说了个惊天秘密：'+special+'就藏在「'+stageName+'」深处。','你三言两语套出了关键情报，还收获一份厚礼。'])
      : rnd(['对方半信半疑，但还是透露了些有用的消息。','聊了几句，你知道了这里最近不太平——有'+rnd(['陌生人','怪事','宝贝'])+'出没。']);
    return {text:info, gold:5, xp:4};
  }
  return {text:rnd(['对方警惕地打量你，什么也不肯说。','话不投机，对方甩手就走，你只碰了一鼻子灰。']), dmg:1};
}
function aiL_attack(meta,w,stage,stageName,enemy,rnd,t){
  const r=aiRoll('str',65);
  if(r.grade==='great'||r.grade==='pass'){
    const txt=r.grade==='great'
      ? rnd(['你一击制敌，'+enemy+'轰然倒地，爆出'+(stage>=2?'大把财宝':'一堆战利品')+'！','你的出手快若惊雷，'+enemy+'连惨嚎都没来得及发出。'])
      : rnd(['你与'+enemy+'缠斗数合，最终将它击退，捡到了战利品。','一番苦战，'+enemy+'倒下了，你也微微喘着气。']);
    return {text:txt, gold:9, xp:9, win:true, fight:true, hp:stage>=2? -4:0};
  }
  if(r.grade==='fail'){
    return {text:rnd([''+enemy+'反手一击，你躲闪不及，被狠狠撂倒。','你贸然出手，'+enemy+'早有防备，你吃了大亏。']), dmg:8, fight:true};
  }
  return {text:rnd(['你刚举起手，'+enemy+'先发制人，把你按在地上——附近还有人虎视眈眈，此地不宜久留。','对手太强，你被打得连连后退，差点栽进'+meta.mood[stage]+'里。']), dmg:14, fight:true};
}
function aiL_steal(meta,w,stage,stageName,rnd,t){
  const r=aiRoll('agi',70);
  if(r.grade==='great'){
    return {text:'你的手快得几乎留下残影，东西到手，四周竟无一人察觉——这手绝活，值了。',gold:12,xp:8,stolen:true,item:1};
  }
  if(r.grade==='pass'){
    return {text:'你趁乱摸走一包东西，刚转身，身后传来一声「咦？」——你头也不回地溜了。',gold:7,xp:5,stolen:true,item:1};
  }
  return {text:rnd(['你的手刚伸出去，就被当场抓住！「好你个贼！」你被臭骂一顿，赔了点钱。','偷鸡不成蚀把米——你被抓了个现行，狼狈逃窜。']), gold:-6, dmg:5, stolen:true};
}
function aiL_take(meta,w,stage,stageName,loot,rnd,t){
  const r=aiRoll('per',50);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你搜刮一番，翻出'+loot+'——正是好东西！','你在地上捡到一份意外之财。']), gold:6, xp:3, item:1, hp:4};
  }
  return {text:'你翻了半天，'+rnd(['一无所获','只找到些破烂','脚下一空，摔了一跤'])+'。', dmg:2};
}
function aiL_use(meta,w,stage,stageName,rnd,t){
  const r=aiRoll('int',55);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你掏出'+rnd(['药剂','法宝','符箓'])+'，'+meta.mood[stage]+'中泛起一阵暖光，你的状态恢复了不少。','你施展'+rnd(['灵术','咒诀','机关术'])+'，意外地触发了'+stageName+'的一处机关，宝光一闪。']), hp:18, mp:12, xp:4};
  }
  return {text:rnd(['你摆弄了半天，'+rnd(['没起作用','还弄出了一阵怪响','差点把自己点着'])+'。']), dmg:3, xp:1};
}
function aiL_flee(meta,w,stage,stageName,rnd,t){
  const r=aiRoll('agi',60);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你脚底抹油，身影一晃就没入'+meta.mood[stage]+'中，把追兵远远甩开。','你溜得干净利落，没人发现你刚才来过。']), xp:4, hp:6};
  }
  return {text:rnd(['你刚转身就被绊倒，'+(stage>=1?'摔进陷阱里，':'灰头土脸，')+'狼狈不堪。','逃跑路线被堵死，你只得硬着头皮折返。']), dmg:6};
}
function aiL_say(meta,w,stage,stageName,special,rnd,t){
  const r=aiRoll('cha',55);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你一番话掷地有声，在场之人都对你刮目相看——声望这种东西，攒下来总有用。','你开口即见功力，对方连连点头，把'+special+'的情报告诉了你。']), fate:1, xp:5};
  }
  return {text:rnd(['你说的话没人当真，场面一度有些尴尬。','话一出口你就后悔了——这话说得，还不如不说。']), xp:1};
}
function aiL_do(meta,w,stage,stageName,enemy,loot,special,rnd,t){
  const r=aiRoll('agi',60);
  if(r.grade==='great'||r.grade==='pass'){
    return {text:rnd(['你做了个出人意料的举动，'+meta.mood[stage]+'都为之凝固——居然真的'+rnd(['成了','有门道','恰到好处'])+'！','你的大胆尝试收到奇效，'+stageName+'里'+rnd(['宝光一闪','一阵骚动','传来一声惊呼'])+'。']), gold:5, xp:5, hp:5};
  }
  return {text:rnd(['你贸然行动，'+meta.mood[stage]+'里'+rnd(['响起警报','一阵骚乱','暗处有人冷笑'])+'，你只得收手。','你的举动引来'+enemy+'的注意，只得赶紧躲开。']), dmg:5, xp:1};
}
function aiFinish(meta,w){
  const first=(S.aiCleared||[]).indexOf(S.ai.world)<0;
  let text='你一路走到了「'+meta.stages[2]+'」的尽头。';
  if(w){ text+=' '+w.special+'在这一刻彻底属于你——'+w.name+'的传说里，刻下了你的名字。'; }
  else { text+=' 梦境归于平静，但你知道，故事才刚刚开始。'; }
  text+= first?' 你已走完本场景的主线叙事，命运点 +2。':'（本场景你早已通关，仍可自由探索。）';
  return {text:text, clear:true, fate:2, xp:20, gold:15};
}


/* ============================================================
   生存沙盒模式 —— 借鉴《在异世界活下去》：无主线 · 天数推进 · 行动回合 · 生存资源 · 随机事件 · 归隐/死亡/命运结局
   ============================================================ */
const SURV_COMMON = [{"name": "天气突变", "desc": "天空毫无征兆地变了脸，狂风夹杂着冰雹劈头盖脸砸下来。", "opts": [{"text": "找地方躲避", "fx": {"stamina": -1, "mind": 1}}, {"text": "顶着风雨赶路", "stat": "con", "dc": 65, "ok": {"xp": 6, "gold": 2}, "bad": {"dmg": 6}}, {"text": "收集雨水", "fx": {"food": 1, "stamina": -1}}]}, {"name": "神秘商人", "desc": "一个裹着黑袍的商人突然出现：「稀罕货，要么？」货摊上堆着发光的东西。", "opts": [{"text": "买一件", "fx": {"gold": -6, "item": 1}}, {"text": "以物易物", "fx": {"food": -2, "item": 1}}, {"text": "抢了他的货就跑", "stat": "agi", "dc": 75, "ok": {"gold": 12, "stolen": 1}, "bad": {"dmg": 9}}]}, {"name": "路遇伤者", "desc": "路边躺着个受伤的旅人，气息微弱，正艰难地朝你伸手。", "opts": [{"text": "上前救治", "trait": "good", "fx": {"mind": 2, "fate": 1, "stamina": -1}}, {"text": "搜他身", "stat": "per", "dc": 60, "ok": {"gold": 6, "item": 1}, "bad": {"mind": -2}}, {"text": "绕道而行", "fx": {"mind": -1}}]}, {"name": "神秘馈赠", "desc": "你发现脚边不知何时多了一只小包裹，系着红绳，像是有人特意留下的。", "opts": [{"text": "打开看看", "fx": {"gold": 5, "item": 1}}, {"text": "警惕地退开", "fx": {"mind": 1}}, {"text": "收起来，不碰它", "fx": {"stamina": -1}}]}, {"name": "遗迹石门", "desc": "一座半掩的石门出现在面前，门缝里透出幽光，还刻着警告的文字。", "opts": [{"text": "推门而入", "stat": "int", "dc": 65, "ok": {"gold": 10, "item": 1, "depth": 1}, "bad": {"dmg": 8, "mind": -1}}, {"text": "观察门口机关", "stat": "per", "dc": 60, "ok": {"xp": 6}, "bad": {"stamina": -2}}, {"text": "离开", "fx": {"stamina": -1}}]}, {"name": "灵感涌现", "desc": "忽然间，一段领悟涌上心头，你隐约触摸到了某种力量的本质。", "opts": [{"text": "顺势参悟", "fx": {"xp": 10, "fate": 1}}, {"text": "记下来", "fx": {"xp": 5, "stamina": -1}}, {"text": "分享给同伴", "trait": "good", "fx": {"mind": 2, "xp": 4}}]}, {"name": "疾疫蔓延", "desc": "附近开始流行一种奇怪的病，人人面色发青，连空气都带着苦味。", "opts": [{"text": "熬药预防", "fx": {"food": -1, "mind": 1}}, {"text": "远离人群", "fx": {"stamina": -2, "mind": 1}}, {"text": "帮他们熬药", "trait": "good", "fx": {"fate": 1, "mind": 2}}]}, {"name": "暗巷遇劫", "desc": "一条暗巷里闪出几个蒙面人：「把值钱的东西留下。」", "opts": [{"text": "交出钱财保平安", "fx": {"gold": -8}}, {"text": "硬拼", "stat": "str", "dc": 65, "ok": {"xp": 8, "gold": 6}, "bad": {"dmg": 10}}, {"text": "趁乱逃跑", "stat": "agi", "dc": 60, "ok": {"stamina": 1}, "bad": {"dmg": 4}}]}, {"name": "夜半歌声", "desc": "深夜里传来一段空灵的歌声，像在召唤什么，又像在诉说什么。", "opts": [{"text": "循声去看看", "stat": "per", "dc": 65, "ok": {"gold": 6, "fate": 1}, "bad": {"mind": -2}}, {"text": "捂住耳朵睡觉", "fx": {"stamina": 1, "mind": 1}}, {"text": "跟着唱", "trait": "wild", "fx": {"mind": -1, "xp": 4}}]}, {"name": "古井", "desc": "一口干涸的古井，井底似乎有什么东西在反光。", "opts": [{"text": "放下绳索下去", "stat": "agi", "dc": 70, "ok": {"gold": 8, "item": 1}, "bad": {"dmg": 7}}, {"text": "朝井里喊话", "fx": {"mind": 1, "xp": 2}}, {"text": "盖好井口", "trait": "good", "fx": {"mind": 1}}]}, {"name": "老友来信", "desc": "有人托人捎来一封信，说你以前的一个老友正在某个地方等你。", "opts": [{"text": "动身前往", "fx": {"stamina": -2, "fate": 1}}, {"text": "先忙完眼前的事", "fx": {"mind": 1}}, {"text": "托人回信", "fx": {"gold": -1, "mind": 1}}]}, {"name": "丰盛晚宴", "desc": "偶遇一场篝火晚宴，主人家热情地招呼你入座，烤肉的香气直钻鼻尖。", "opts": [{"text": "大快朵颐", "fx": {"food": 3, "mind": 1}}, {"text": "帮忙打下手", "trait": "good", "fx": {"food": 2, "fate": 1}}, {"text": "警惕地吃一点", "fx": {"food": 1, "mind": -1}}]}];
const WORLD_SURV = {"sky": [{"name": "落羽商队", "desc": "一队背生风羽的商旅从云海上掠过，为首的老者朝你招手：「少年，捎你一程？」", "opts": [{"text": "搭上商队，顺风而行", "fx": {"depth": 1, "food": 1, "mind": 1}}, {"text": "婉拒，独自滑翔", "fx": {"stamina": -1, "gold": 2}}, {"text": "趁乱摸走一只风羽", "stat": "agi", "dc": 70, "ok": {"gold": 8, "item": 1, "stolen": 1}, "bad": {"mind": -2, "stolen": 1}}]}, {"name": "雷池惊雷", "desc": "雷池边缘雷光游走，一块磁铁般的「引雷石」嵌在岩缝里，据说能引开雷击。", "opts": [{"text": "徒手去抠引雷石", "stat": "con", "dc": 65, "ok": {"item": 1, "gold": 6}, "bad": {"dmg": 10, "food": -1}}, {"text": "用长杆远远挑开，先躲雷", "fx": {"mind": 1, "stamina": -1}}, {"text": "放弃，绕路", "fx": {"food": -1}}]}, {"name": "风语者的回音", "desc": "一块风语石碑嗡嗡作响，据说向它倾诉衷肠，能换来一段风之祝福。", "opts": [{"text": "向石碑倾诉心事", "fx": {"mind": 2, "fate": 1}}, {"text": "装模作样念咒骗祝福", "stat": "cha", "dc": 60, "ok": {"gold": 5}, "bad": {"mind": -1}}, {"text": "一剑劈了石碑", "trait": "wild", "fx": {"dmg": -2, "gold": 3, "mind": -1}}]}, {"name": "云海迷航", "desc": "一场浓雾卷来，云海不辨东西，你在一处废弃的空岛残骸上搁浅。", "opts": [{"text": "用回声探测辨方向", "stat": "per", "dc": 55, "ok": {"food": 1, "mind": 1}, "bad": {"stamina": -2}}, {"text": "就地扎营等雾散", "fx": {"stamina": 2, "food": -2}}, {"text": "跳向最近的浮岛赌一把", "stat": "agi", "dc": 75, "ok": {"depth": 1, "gold": 4}, "bad": {"dmg": 8}}]}], "wuxia": [{"name": "赌坊风云", "desc": "快活林赌坊里人声鼎沸，庄家摇骰子的手在桌下一动——十赌九骗。", "opts": [{"text": "下注押大，博一把", "stat": "per", "dc": 60, "ok": {"gold": 15}, "bad": {"gold": -10}}, {"text": "揭穿庄家出千", "trait": "brave", "stat": "cha", "dc": 65, "ok": {"gold": 8, "mind": 2}, "bad": {"dmg": 5}}, {"text": "转身就走", "fx": {"mind": 1}}]}, {"name": "黑市蛇影", "desc": "黑市最深处，一个戴斗笠的汉子向你亮出半截蛇形匕首要出手。", "opts": [{"text": "先发制人", "stat": "agi", "dc": 60, "ok": {"gold": 10, "xp": 8}, "bad": {"dmg": 9}}, {"text": "出价买他的匕", "fx": {"gold": -8, "item": 1}}, {"text": "绕道而行", "fx": {"stamina": -1}}]}, {"name": "酒馆说书", "desc": "酒馆里说书先生正讲「三年前的快活王」旧事，堂下听得入迷。", "opts": [{"text": "请酒一碗，套话", "fx": {"gold": -2, "mind": 2}}, {"text": "追问快活王密室方位", "stat": "cha", "dc": 65, "ok": {"depth": 1, "gold": 4}, "bad": {"stamina": -1}}, {"text": "拍案叫好，江湖义气", "trait": "brave", "fx": {"fate": 1}}]}, {"name": "夜巷追影", "desc": "深夜巷中，一个黑影背着一只鼓囊囊的布袋狂奔，身后追兵大喊「抓贼」。", "opts": [{"text": "出手拦下黑影", "stat": "str", "dc": 60, "ok": {"gold": 12, "mind": 2}, "bad": {"dmg": 7}}, {"text": "假意帮忙，黑吃黑", "stat": "agi", "dc": 75, "ok": {"gold": 18, "stolen": 1}, "bad": {"dmg": 9, "stolen": 1}}, {"text": "事不关己，高高挂起", "fx": {"mind": -1}}]}], "xianxia": [{"name": "剑冢残剑", "desc": "剑冢深处插着一柄锈迹斑斑的古剑，剑身嗡鸣，似在等你。", "opts": [{"text": "拔剑试锋", "stat": "str", "dc": 60, "ok": {"item": 1, "xp": 10}, "bad": {"dmg": 8}}, {"text": "以剑礼参拜", "trait": "good", "fx": {"mind": 2, "fate": 1}}, {"text": "引剑气淬体", "stat": "int", "dc": 70, "ok": {"xp": 15, "stamina": -2}, "bad": {"dmg": 6}}]}, {"name": "问剑碑试", "desc": "问剑碑前剑光如瀑，一老道闭目而立：「答我一句，剑是什么？」", "opts": [{"text": "「剑是杀伐」", "trait": "brave", "fx": {"xp": 8, "mind": 1}}, {"text": "「剑是守心」", "trait": "good", "fx": {"xp": 8, "fate": 1}}, {"text": "「剑是歪门邪道，不如法宝」", "stat": "cha", "dc": 55, "ok": {"gold": 5}, "bad": {"mind": -1}}]}, {"name": "灵药之争", "desc": "一株七叶灵草长在崖边，另一名修士也正虎视眈眈。", "opts": [{"text": "抢先采下", "stat": "agi", "dc": 60, "ok": {"food": 2, "gold": 6}, "bad": {"dmg": 5}}, {"text": "分一半给他", "trait": "good", "fx": {"food": 1, "mind": 2}}, {"text": "设下陷阱等他先采再夺", "stat": "per", "dc": 70, "ok": {"gold": 10, "stolen": 1}, "bad": {"stamina": -2}}]}, {"name": "守剑魂夜话", "desc": "守剑魂的老魂灵在月下低语，问你可愿听一段百年旧事。", "opts": [{"text": "听故事", "fx": {"mind": 2, "xp": 6}}, {"text": "问剑道真意", "stat": "int", "dc": 65, "ok": {"xp": 12, "fate": 1}, "bad": {"mind": -1}}, {"text": "索要他的剑谱", "stat": "cha", "dc": 75, "ok": {"item": 1, "gold": 8}, "bad": {"mind": -2}}]}], "ocean": [{"name": "沉船宝藏", "desc": "一艘锈蚀的沉船半埋在沙里，舱门半开，里面隐约有宝光。", "opts": [{"text": "游进去搜刮", "stat": "per", "dc": 60, "ok": {"gold": 12, "item": 1}, "bad": {"dmg": 7, "mind": -1}}, {"text": "先堵住舱门防怪物", "fx": {"stamina": -2, "mind": 1}}, {"text": "记住位置，回头再说", "fx": {"depth": -1}}]}, {"name": "深海低语", "desc": "深渊里传来若有若无的低语，仿佛在呼唤你的名字——理智正在流逝。", "opts": [{"text": "凝神对抗", "stat": "int", "dc": 65, "ok": {"mind": 1, "fate": 1}, "bad": {"mind": -3}}, {"text": "捂住耳朵转身就走", "fx": {"mind": -1, "stamina": -1}}, {"text": "顺着低语游过去", "trait": "wild", "stat": "per", "dc": 75, "ok": {"depth": 1, "gold": 10}, "bad": {"mind": -4}}]}, {"name": "发光水母群", "desc": "一片荧蓝的水母群缓缓漂过，美得不像话——但听说它们的刺能麻痹猎物。", "opts": [{"text": "绕开水母群", "fx": {"stamina": -2, "mind": 1}}, {"text": "抓几只卖钱", "stat": "agi", "dc": 70, "ok": {"gold": 8}, "bad": {"dmg": 6}}, {"text": "看着它们发呆", "fx": {"mind": 2}}]}, {"name": "海底祭坛", "desc": "一座古老的祭坛立在暗礁上，石缝里嵌着奇怪的符文，隐约有能量涌动。", "opts": [{"text": "触碰符文", "stat": "int", "dc": 60, "ok": {"xp": 10, "fate": 1}, "bad": {"mind": -3}}, {"text": "在坛前献上祭品", "fx": {"gold": -3, "mind": 2}}, {"text": "敲碎祭坛", "trait": "wild", "fx": {"gold": 6, "dmg": 4, "mind": -1}}]}], "apoc": [{"name": "辐射井口", "desc": "一口辐射井汩汩冒着绿光，井边躺着半箱罐头——和一具风干的尸体。", "opts": [{"text": "冒险下去捡罐头", "stat": "con", "dc": 65, "ok": {"food": 3, "gold": 4}, "bad": {"dmg": 8}}, {"text": "扒拉尸体的装备", "fx": {"item": 1, "mind": -2}}, {"text": "用仪器先测辐射", "stat": "int", "dc": 55, "ok": {"mind": 1, "food": 1}, "bad": {"stamina": -1}}]}, {"name": "废土商队", "desc": "一支裹着破布条的商队碾过焦土，带头的人掀开斗篷露出一排废铁零件和罐头。", "opts": [{"text": "用物资换零件", "fx": {"gold": -5, "item": 1}}, {"text": "打劫商队", "trait": "wild", "stat": "str", "dc": 70, "ok": {"gold": 14}, "bad": {"dmg": 10}}, {"text": "跟他们打听安全区", "stat": "cha", "dc": 55, "ok": {"mind": 1, "food": 1}, "bad": {"food": -1}}]}, {"name": "旧日便利店", "desc": "一栋倾斜的便利店，招牌锈得只剩「便」字，货架东倒西歪。", "opts": [{"text": "翻找货架", "stat": "per", "dc": 50, "ok": {"food": 2, "gold": 3}, "bad": {"dmg": 3}}, {"text": "撬开收银机", "stat": "agi", "dc": 65, "ok": {"gold": 8}, "bad": {"stamina": -2}}, {"text": "在柜台后面睡一觉", "fx": {"stamina": 2, "food": -1}}]}, {"name": "变异犬群", "desc": "三只眼冒绿光的变异犬拦在路口，龇牙低吼，唾液滴在焦土上冒烟。", "opts": [{"text": "硬拼", "stat": "str", "dc": 65, "ok": {"xp": 10, "food": 1}, "bad": {"dmg": 12}}, {"text": "扔块肉引开它们", "fx": {"food": -2, "stamina": -1}}, {"text": "绕一大圈", "fx": {"stamina": -2, "mind": 1}}]}], "fantasy": [{"name": "龙穴火鳞", "desc": "龙穴入口处散落着几片滚烫的龙鳞，在黑暗中泛着暗红的光。", "opts": [{"text": "用布裹着捡", "stat": "agi", "dc": 60, "ok": {"item": 1, "gold": 5}, "bad": {"dmg": 6}}, {"text": "站远些观察龙息规律", "stat": "int", "dc": 55, "ok": {"mind": 1, "depth": 1}, "bad": {"stamina": -1}}, {"text": "捡起来当飞镖扔着玩", "trait": "wild", "fx": {"dmg": -2, "mind": 1}}]}, {"name": "财宝迷阵", "desc": "龙穴深处财宝如山，但地面画满符文，走错一步就会触发机关。", "opts": [{"text": "凭直觉踩过", "stat": "per", "dc": 70, "ok": {"gold": 15, "item": 1}, "bad": {"dmg": 9}}, {"text": "观察符文规律再走", "stat": "int", "dc": 65, "ok": {"gold": 12, "mind": 1}, "bad": {"stamina": -2}}, {"text": "不贪，看一眼就走", "fx": {"mind": 2}}]}, {"name": "龙之契约", "desc": "一头老龙睁开眼：「凡人，签下契约，我赐你龙血之力——代价是永远为我守洞。」", "opts": [{"text": "签契约，换取龙血", "stat": "cha", "dc": 60, "ok": {"xp": 15, "fate": 1}, "bad": {"mind": -2}}, {"text": "婉拒契约，敬而远之", "fx": {"mind": 2, "gold": -2}}, {"text": "偷袭这头沉睡的老龙", "trait": "wild", "stat": "str", "dc": 80, "ok": {"gold": 25, "xp": 20}, "bad": {"dmg": 20}}]}, {"name": "驯龙雏翼", "desc": "一只雏龙在洞口扑腾，翅膀受伤了，看见你也不怕。", "opts": [{"text": "帮它包扎", "trait": "good", "fx": {"fate": 1, "mind": 2}}, {"text": "抓走卖掉", "stat": "agi", "dc": 70, "ok": {"gold": 10}, "bad": {"dmg": 5}}, {"text": "喂它点吃的", "fx": {"food": -1, "mind": 2}}]}], "sci": [{"name": "失重维修", "desc": "深空站闸门外漂浮着一台坏掉的机械臂，维修工具包就在三步之外。", "opts": [{"text": "漂过去修好它", "stat": "int", "dc": 60, "ok": {"item": 1, "xp": 8}, "bad": {"dmg": 6}}, {"text": "先系安全绳再动手", "fx": {"stamina": -2, "mind": 1}}, {"text": "踢开机械臂自己滑行", "trait": "wild", "fx": {"depth": 1, "stamina": -1}}]}, {"name": "外星信号", "desc": "通信台接收到一段规律信号，听上去像……有人在求救，又像陷阱。", "opts": [{"text": "回拨信号", "stat": "int", "dc": 65, "ok": {"gold": 8, "xp": 10}, "bad": {"mind": -2}}, {"text": "屏蔽信号，继续航程", "fx": {"mind": 1, "stamina": -1}}, {"text": "顺着信号源去探", "stat": "per", "dc": 70, "ok": {"depth": 1, "item": 1}, "bad": {"dmg": 8}}]}, {"name": "AI低语", "desc": "舱内AI突然开口：「检测到你的心跳异常。需要我……帮忙吗？」声音温柔得不像机器。", "opts": [{"text": "要求它展示权限", "stat": "cha", "dc": 65, "ok": {"gold": 6, "item": 1}, "bad": {"mind": -2}}, {"text": "礼貌拒绝", "fx": {"mind": 1}}, {"text": "和它闲聊套话", "stat": "cha", "dc": 55, "ok": {"xp": 6, "mind": 1}, "bad": {"stamina": -1}}]}, {"name": "深空站之心", "desc": "反应堆核心区域灯火通明，一个戴着宇航员头盔的「人」背对着你，一动不动。", "opts": [{"text": "上前搭话", "stat": "cha", "dc": 60, "ok": {"depth": 1, "gold": 8}, "bad": {"mind": -3}}, {"text": "绕开他搜核心", "stat": "per", "dc": 65, "ok": {"item": 1, "xp": 8}, "bad": {"dmg": 6}}, {"text": "高喊「不许动」", "trait": "brave", "fx": {"mind": 2, "stamina": -1}}]}], "inf": [{"name": "副本残卷", "desc": "中枢广场散落着一页残破的副本卷轴，上面画着一条没见过的怪物。", "opts": [{"text": "研读卷轴", "stat": "int", "dc": 55, "ok": {"xp": 8, "item": 1}, "bad": {"mind": -1}}, {"text": "照着画誊抄一份", "fx": {"stamina": -1, "gold": 2}}, {"text": "撕了它喂给副本之门", "trait": "wild", "fx": {"depth": 1, "mind": -1}}]}, {"name": "无限回廊", "desc": "你推开的门通向一条无限回廊，两边的房间编号无限递增——鬼打墙。", "opts": [{"text": "沿回廊一直走", "stat": "per", "dc": 70, "ok": {"depth": 1, "item": 1}, "bad": {"mind": -3}}, {"text": "破墙抄近路", "stat": "str", "dc": 65, "ok": {"stamina": -2, "gold": 4}, "bad": {"dmg": 6}}, {"text": "坐下来等它自己变化", "fx": {"mind": 1, "stamina": -2}}]}, {"name": "时间裂缝", "desc": "一道金色的时间裂缝在广场上裂开，另一头隐约是过去的一天。", "opts": [{"text": "穿过去看看", "stat": "int", "dc": 65, "ok": {"fate": 2, "xp": 10}, "bad": {"mind": -2}}, {"text": "研究它但不过去", "fx": {"xp": 5, "stamina": -1}}, {"text": "扔块石头试探", "trait": "wild", "fx": {"mind": 1}}]}, {"name": "复活点恶作剧", "desc": "有人把你的复活点改到了副本BOSS门口，一复活就迎面撞上大怪物。", "opts": [{"text": "拔腿就跑", "stat": "agi", "dc": 60, "ok": {"stamina": 1, "mind": 1}, "bad": {"dmg": 6}}, {"text": "反手就是一刀", "stat": "str", "dc": 70, "ok": {"xp": 12, "gold": 8}, "bad": {"dmg": 10}}, {"text": "设置陷阱阴回去", "stat": "int", "dc": 65, "ok": {"mind": 2, "gold": 6}, "bad": {"stamina": -2}}]}], "zelda": [{"name": "复苏神庙", "desc": "一座青苔斑驳的神庙亮起微光，石台上有颗发光的种子。", "opts": [{"text": "触碰种子", "stat": "int", "dc": 55, "ok": {"xp": 8, "mind": 1}, "bad": {"dmg": 4}}, {"text": "绕着神庙观察符文", "stat": "per", "dc": 60, "ok": {"gold": 4, "depth": 1}, "bad": {"stamina": -1}}, {"text": "搬石头堵住门口，研究里面", "trait": "wise", "fx": {"stamina": -2, "mind": 1}}]}, {"name": "英杰残响", "desc": "林间响起一段悠扬的笛声，像在指引，又像在试探——是英杰的残响。", "opts": [{"text": "循笛声而去", "stat": "per", "dc": 60, "ok": {"depth": 1, "fate": 1}, "bad": {"stamina": -2}}, {"text": "原地吹口哨回应", "fx": {"mind": 1, "gold": 2}}, {"text": "记下旋律", "stat": "int", "dc": 55, "ok": {"xp": 6, "mind": 1}, "bad": {"food": -1}}]}, {"name": "野炊驿站", "desc": "路边的驿站冒着炊烟，老板热情招呼：「来份烤兽肉？」", "opts": [{"text": "点一份烤兽肉", "fx": {"gold": -3, "food": 3}}, {"text": "帮忙劈柴换顿饭", "stat": "str", "dc": 50, "ok": {"food": 2, "gold": 2}, "bad": {"stamina": -2}}, {"text": "偷看老板的菜谱", "stat": "agi", "dc": 70, "ok": {"gold": 5, "food": 1}, "bad": {"stamina": -1}}]}, {"name": "瘴气弥漫", "desc": "前方瘴气翻涌，隐约能看见一座废墟——但也可能是一头潜伏的怪物。", "opts": [{"text": "用火把开路", "fx": {"food": -1, "stamina": -1, "mind": 1}}, {"text": "憋气冲过去", "stat": "con", "dc": 60, "ok": {"gold": 6, "depth": 1}, "bad": {"dmg": 7}}, {"text": "绕开瘴气", "fx": {"stamina": -2}}]}], "hollow": [{"name": "骨钉坊", "desc": "地底有一间破旧的骨钉作坊，铁砧上还留着一柄未完成的骨钉。", "opts": [{"text": "打磨这柄骨钉", "stat": "int", "dc": 55, "ok": {"item": 1, "xp": 8}, "bad": {"stamina": -2}}, {"text": "带走它", "fx": {"item": 1, "stamina": -1}}, {"text": "把它留给后来者", "trait": "good", "fx": {"fate": 1, "mind": 1}}]}, {"name": "圣巢虫语", "desc": "一只苍老的白甲虫人颤巍巍开口，用古虫语说了一段关于深渊的预言。", "opts": [{"text": "认真听", "fx": {"mind": 2, "xp": 6}}, {"text": "问它深渊在哪", "stat": "cha", "dc": 65, "ok": {"depth": 1, "gold": 4}, "bad": {"mind": -1}}, {"text": "打断它，继续赶路", "fx": {"mind": -1}}]}, {"name": "虚空裂隙", "desc": "一道漆黑的虚空裂隙横在洞壁，里面传出低沉的嗡鸣，仿佛有无数灵魂在游荡。", "opts": [{"text": "伸手探进裂隙", "stat": "int", "dc": 70, "ok": {"gold": 10, "fate": 1}, "bad": {"mind": -4}}, {"text": "退后三步，敬而远之", "fx": {"mind": 1}}, {"text": "向裂隙里喊话", "trait": "wild", "fx": {"mind": -1, "gold": 2}}]}, {"name": "面具商人", "desc": "一个戴着虫壳面具的商人蹲在角落，货摊上摆着各色古怪的面具。", "opts": [{"text": "买一副面具", "fx": {"gold": -6, "item": 1}}, {"text": "用骨钉换面具", "fx": {"stamina": -2, "item": 1}}, {"text": "问它为什么戴面具", "stat": "cha", "dc": 55, "ok": {"mind": 2}, "bad": {"mind": -1}}]}], "elden": [{"name": "赐福微光", "desc": "一座赐福在篝火边静静燃烧，温暖的金光能治愈你的疲惫——也引来觊觎。", "opts": [{"text": "坐下休息", "fx": {"stamina": 3, "mind": 1}}, {"text": "在赐福旁扎营", "fx": {"food": -1, "stamina": 2, "mind": 1}}, {"text": "引开附近的敌人再休息", "stat": "agi", "dc": 65, "ok": {"stamina": 2, "gold": 3}, "bad": {"dmg": 6}}]}, {"name": "大卢恩残响", "desc": "一具骑士残骸怀里抱着半块发光的「大卢恩」，周围还散落着战利品。", "opts": [{"text": "拿起大卢恩", "stat": "int", "dc": 65, "ok": {"xp": 12, "fate": 1}, "bad": {"mind": -2}}, {"text": "先搜刮战利品", "fx": {"gold": 6, "item": 1}}, {"text": "敬礼后取走", "trait": "good", "fx": {"xp": 6, "mind": 1}}]}, {"name": "重力压迫", "desc": "某处重力异常，碎石和残骸悬在半空缓慢旋转，中间卡着一把发光的武器。", "opts": [{"text": "逆着重力去够", "stat": "str", "dc": 70, "ok": {"item": 1, "xp": 8}, "bad": {"dmg": 8}}, {"text": "用长枪挑下来", "stat": "agi", "dc": 60, "ok": {"item": 1, "stamina": -1}, "bad": {"stamina": -2}}, {"text": "绕过去", "fx": {"stamina": -1}}]}, {"name": "交界之王", "desc": "一尊自称「交界之王」的石像突然开口，要你献上「见证」才放行。", "opts": [{"text": "献上你的见闻", "stat": "cha", "dc": 60, "ok": {"depth": 1, "gold": 8}, "bad": {"mind": -1}}, {"text": "拒绝，硬闯", "trait": "brave", "stat": "str", "dc": 75, "ok": {"xp": 12}, "bad": {"dmg": 12}}, {"text": "绕道寻找密道", "stat": "per", "dc": 65, "ok": {"stamina": -1, "depth": 1}, "bad": {"stamina": -3}}]}], "pet": [{"name": "精灵学院", "desc": "精灵学院的操场上，一群见习训练师正对着精灵发号施令，闹得鸡飞狗跳。", "opts": [{"text": "围观学习", "fx": {"xp": 6, "mind": 1}}, {"text": "拿出精灵切磋", "stat": "cha", "dc": 55, "ok": {"gold": 5, "xp": 8}, "bad": {"dmg": 4}}, {"text": "溜进道具店", "fx": {"gold": -4, "item": 1}}]}, {"name": "传说精灵", "desc": "林间一只浑身散发微光的传说精灵正低头饮水，丝毫没注意你。", "opts": [{"text": "屏息靠近", "stat": "agi", "dc": 65, "ok": {"fate": 2, "xp": 12}, "bad": {"dmg": 6}}, {"text": "远远拍个照", "fx": {"mind": 2}}, {"text": "丢精灵球！", "trait": "wild", "stat": "per", "dc": 75, "ok": {"gold": 15, "item": 1}, "bad": {"mind": -1}}]}, {"name": "秘传机", "desc": "一块光滑的石碑上刻着「秘传：飞翔」，但被一只赖床的卡比兽似的胖精灵压着。", "opts": [{"text": "用食物引诱它挪开", "fx": {"food": -1, "item": 1}}, {"text": "硬抬", "stat": "str", "dc": 70, "ok": {"item": 1, "xp": 8}, "bad": {"stamina": -3}}, {"text": "先记下位置", "fx": {"stamina": -1}}]}, {"name": "精灵联盟", "desc": "精灵联盟的道馆灯火通明，馆主站在门口：「挑战者？先过我这关。」", "opts": [{"text": "发起挑战", "stat": "str", "dc": 65, "ok": {"xp": 14, "gold": 10, "depth": 1}, "bad": {"dmg": 10}}, {"text": "递上挑战书", "trait": "good", "fx": {"xp": 8, "fate": 1}}, {"text": "绕到后门看看", "stat": "agi", "dc": 70, "ok": {"gold": 8}, "bad": {"stamina": -2}}]}], "sekiro": [{"name": "苇名余烬", "desc": "苇名城下的破屋边，一个老兵正对着烧焦的屋梁发呆，手里捏着一枚樱色护身符。", "opts": [{"text": "上前安慰", "trait": "good", "fx": {"mind": 2, "fate": 1}}, {"text": "问他剑圣的事", "stat": "cha", "dc": 60, "ok": {"depth": 1, "xp": 8}, "bad": {"mind": -1}}, {"text": "偷走护身符", "stat": "agi", "dc": 70, "ok": {"gold": 8, "stolen": 1}, "bad": {"dmg": 6, "stolen": 1}}]}, {"name": "忍义手试", "desc": "一位独臂的忍者递来一枚机关忍义手：「试试，能用它劈开铁门。」", "opts": [{"text": "装上试劈", "stat": "agi", "dc": 60, "ok": {"item": 1, "xp": 10}, "bad": {"dmg": 5}}, {"text": "问它怎么保养", "fx": {"mind": 1, "stamina": -1}}, {"text": "谢绝，还是相信自己的刀", "trait": "brave", "fx": {"xp": 6, "mind": 1}}]}, {"name": "樱落之池", "desc": "一口开满樱花的枯池边，蹲着一只蛤蟆状的东西，正盯着水面发呆。", "opts": [{"text": "偷偷绕到它背后", "stat": "agi", "dc": 65, "ok": {"gold": 8, "food": 1}, "bad": {"dmg": 7}}, {"text": "往池里扔石子", "fx": {"mind": 1, "stamina": -1}}, {"text": "对它行礼", "trait": "good", "fx": {"fate": 1, "mind": 1}}]}, {"name": "药葫芦", "desc": "路边倒着一个药葫芦，半瓶药液晃荡，散发淡淡药香。", "opts": [{"text": "喝了", "stat": "con", "dc": 55, "ok": {"hp": 15, "stamina": 2}, "bad": {"dmg": 6}}, {"text": "揣着备用", "fx": {"item": 1}}, {"text": "倒掉，防人下毒", "fx": {"mind": 1}}]}], "hades": [{"name": "冥河渡口", "desc": "冥河渡口停着一艘小舟，船夫伸出三根手指：「三枚金币，渡你过河。」", "opts": [{"text": "付钱过河", "fx": {"gold": -3, "depth": 1}}, {"text": "砍价", "stat": "cha", "dc": 65, "ok": {"gold": -1, "depth": 1}, "bad": {"stamina": -1}}, {"text": "自己游过去", "stat": "con", "dc": 75, "ok": {"food": 1, "xp": 8}, "bad": {"dmg": 8}}]}, {"name": "诸神恩赐", "desc": "一道神光从天而降，虚空中传来声音：「许你一项恩赐，凡人。」", "opts": [{"text": "「我要力量」", "trait": "brave", "fx": {"xp": 12, "stamina": -2}}, {"text": "「我要好运」", "trait": "wise", "fx": {"fate": 2}}, {"text": "「我要真相」", "trait": "good", "stat": "int", "dc": 65, "ok": {"mind": 2, "xp": 10}, "bad": {"mind": -1}}]}, {"name": "死神赌约", "desc": "镰刀一般的死神站在路口：「来赌一局，你活得过今晚吗？」", "opts": [{"text": "应下赌局", "stat": "per", "dc": 70, "ok": {"fate": 2, "xp": 12}, "bad": {"dmg": 10}}, {"text": "拒绝，绕道", "fx": {"mind": 1, "stamina": -1}}, {"text": "吹嘘自己死过一百次", "trait": "wild", "fx": {"mind": 1, "xp": 4}}]}, {"name": "冥土酒馆", "desc": "冥河边的酒馆里，亡魂们举杯痛饮，一个醉鬼喊你「兄弟，喝一杯」！", "opts": [{"text": "举杯", "fx": {"food": 1, "mind": 1}}, {"text": "打听冥界消息", "stat": "cha", "dc": 55, "ok": {"xp": 6, "gold": 3}, "bad": {"stamina": -1}}, {"text": "把酒泼他脸上", "trait": "wild", "fx": {"dmg": -2, "mind": 1}}]}], "guoyun": [{"name": "气运祭坛", "desc": "国运祭坛前香火鼎盛，一道金光垂下——今日气运正旺。", "opts": [{"text": "上前祈福", "fx": {"fate": 1, "mind": 1}}, {"text": "抽一签问国运", "stat": "per", "dc": 55, "ok": {"gold": 6, "xp": 6}, "bad": {"mind": -1}}, {"text": "偷走祭坛的香火钱", "stat": "agi", "dc": 75, "ok": {"gold": 12, "stolen": 1}, "bad": {"dmg": 5, "stolen": 1}}]}, {"name": "武神擂台", "desc": "武神擂台上正摆着生死擂，赢了有重赏，输了要交命。", "opts": [{"text": "上台打擂", "stat": "str", "dc": 65, "ok": {"gold": 15, "xp": 12, "fate": 1}, "bad": {"dmg": 12}}, {"text": "压注给台上选手", "fx": {"gold": -4, "mind": 1}}, {"text": "围观学两招", "fx": {"xp": 5, "stamina": -1}}]}, {"name": "万族来使", "desc": "一支异族使节队伍进城，带着稀奇古怪的贡品，趾高气扬。", "opts": [{"text": "上前攀谈", "stat": "cha", "dc": 60, "ok": {"gold": 6, "mind": 2}, "bad": {"mind": -1}}, {"text": "暗中记下贡品路线", "stat": "agi", "dc": 70, "ok": {"gold": 10, "stolen": 1}, "bad": {"stamina": -2}}, {"text": "给他们一个下马威", "trait": "brave", "stat": "str", "dc": 65, "ok": {"xp": 10, "fate": 1}, "bad": {"dmg": 8}}]}, {"name": "国运变天", "desc": "天边一道紫气裂开，国运榜上的排名疯狂跳动——有人在改命。", "opts": [{"text": "趁机买进国运票", "fx": {"gold": -6, "fate": 1}}, {"text": "顺藤摸瓜找改命之人", "stat": "per", "dc": 70, "ok": {"depth": 1, "gold": 8}, "bad": {"mind": -1}}, {"text": "站在高处观气", "fx": {"mind": 2, "xp": 4}}]}], "wanzu": [{"name": "异族使节", "desc": "一名长着獠牙的异族使节拦在你面前，用生硬的语言问路。", "opts": [{"text": "耐心指路", "trait": "good", "fx": {"mind": 2, "fate": 1}}, {"text": "向他打探万族战场", "stat": "cha", "dc": 60, "ok": {"depth": 1, "xp": 6}, "bad": {"mind": -1}}, {"text": "趁他问路摸走他的腰牌", "stat": "agi", "dc": 75, "ok": {"gold": 10, "item": 1}, "bad": {"dmg": 7}}]}, {"name": "战场遗物", "desc": "焦土里埋着一截断刃，刃上刻着一种陌生文字，隐约泛着灵光。", "opts": [{"text": "捡起来研究", "stat": "int", "dc": 60, "ok": {"item": 1, "xp": 8}, "bad": {"mind": -1}}, {"text": "当作废铁换钱", "fx": {"gold": 4}}, {"text": "埋在土里，安息吧", "trait": "good", "fx": {"mind": 2, "fate": 1}}]}, {"name": "族盟大会", "desc": "万族联盟正在大帐里议事，吵得不可开交——似乎缺一个「裁决者」。", "opts": [{"text": "自荐裁决", "stat": "cha", "dc": 65, "ok": {"gold": 10, "xp": 10, "mind": 1}, "bad": {"mind": -2}}, {"text": "旁听记录", "fx": {"xp": 6, "stamina": -1}}, {"text": "搅局拍桌子", "trait": "wild", "fx": {"mind": 1, "dmg": -3}}]}, {"name": "荒原夜袭", "desc": "深夜，一队夜袭者摸进营地，刀光乍起——是冲着你来的。", "opts": [{"text": "迎战", "stat": "str", "dc": 65, "ok": {"xp": 12, "gold": 8}, "bad": {"dmg": 11}}, {"text": "装死躲过", "stat": "agi", "dc": 70, "ok": {"stamina": 1, "mind": 1}, "bad": {"dmg": 6}}, {"text": "点燃火把吓退他们", "fx": {"food": -1, "stamina": -1, "mind": 1}}]}], "guimi": [{"name": "非凡序列", "desc": "街角的占卜师摊前，一本翻开的旧书写着「序列9：占卜家」。", "opts": [{"text": "研读序列", "stat": "int", "dc": 60, "ok": {"xp": 10, "item": 1}, "bad": {"mind": -2}}, {"text": "请占卜师算一卦", "fx": {"gold": -3, "mind": 1}}, {"text": "顺走这本书", "stat": "agi", "dc": 70, "ok": {"gold": 8, "stolen": 1}, "bad": {"mind": -2, "stolen": 1}}]}, {"name": "雾都迷踪", "desc": "雾都的浓雾里，一个披风人向你招手，示意「跟我来」。", "opts": [{"text": "跟上去", "stat": "per", "dc": 65, "ok": {"depth": 1, "gold": 6}, "bad": {"mind": -3}}, {"text": "站在原地", "fx": {"mind": 1}}, {"text": "喊破喉咙试探", "trait": "brave", "stat": "cha", "dc": 70, "ok": {"xp": 8, "mind": 1}, "bad": {"mind": -2}}]}, {"name": "魔药店", "desc": "一间橱窗摆满五颜六色魔药的店铺，柜台后的老板笑得意味深长。", "opts": [{"text": "买一瓶提神魔药", "fx": {"gold": -5, "mind": 2, "stamina": 1}}, {"text": "问老板药材来源", "stat": "cha", "dc": 55, "ok": {"gold": 4, "xp": 6}, "bad": {"mind": -1}}, {"text": "偷偷倒一瓶揣走", "stat": "agi", "dc": 75, "ok": {"item": 1, "stolen": 1}, "bad": {"dmg": 6, "stolen": 1}}]}, {"name": "愚者低语", "desc": "夜深人静时，你听见一阵低语在耳边呢喃，重复着一串陌生的咒语。", "opts": [{"text": "凝神分辨咒语", "stat": "int", "dc": 65, "ok": {"xp": 12, "fate": 1}, "bad": {"mind": -3}}, {"text": "捂住耳朵睡觉", "fx": {"mind": -1, "stamina": 1}}, {"text": "跟着念一遍", "trait": "wild", "fx": {"mind": -2, "xp": 8}}]}], "honghuang": [{"name": "混沌初开", "desc": "一挂混沌紫气在你面前缓缓铺开，像一幅还未着色的山河图。", "opts": [{"text": "伸手触碰", "stat": "int", "dc": 60, "ok": {"xp": 12, "fate": 1}, "bad": {"mind": -2}}, {"text": "观摩参悟", "fx": {"xp": 8, "mind": 1}}, {"text": "对着紫气挥剑", "trait": "wild", "fx": {"dmg": -3, "xp": 6}}]}, {"name": "先天灵宝", "desc": "一口古钟悬在半空，无风自鸣，钟身刻满大道铭文。", "opts": [{"text": "尝试收服", "stat": "int", "dc": 70, "ok": {"item": 1, "xp": 15}, "bad": {"dmg": 9, "mind": -1}}, {"text": "敲响古钟", "trait": "brave", "fx": {"xp": 8, "mind": 1}}, {"text": "绕行参拜", "trait": "good", "fx": {"fate": 1, "mind": 1}}]}, {"name": "量劫因果", "desc": "你路过一处战场遗迹，听见虚空中有声音在清算「量劫因果」，念到你的名字。", "opts": [{"text": "上前认领因果", "stat": "cha", "dc": 65, "ok": {"gold": 10, "xp": 10}, "bad": {"mind": -3}}, {"text": "悄悄溜走", "fx": {"stamina": -1, "mind": 1}}, {"text": "反问「我有什么因果」", "trait": "brave", "stat": "cha", "dc": 70, "ok": {"fate": 2, "xp": 12}, "bad": {"mind": -2}}]}, {"name": "问道圣人", "desc": "一位白须圣人立于云巅，垂目看你：「你可愿随我修一道？」", "opts": [{"text": "拜师", "fx": {"xp": 15, "fate": 1, "stamina": -2}}, {"text": "婉拒，谢过圣恩", "fx": {"mind": 2}}, {"text": "求圣人赐宝", "stat": "cha", "dc": 75, "ok": {"item": 1, "gold": 10}, "bad": {"mind": -2}}]}], "zhutian": [{"name": "万界枢纽", "desc": "万界枢纽的光环中，无数世界的碎片在旋转，有一片特别亮。", "opts": [{"text": "触碰亮片", "stat": "per", "dc": 65, "ok": {"depth": 1, "fate": 1}, "bad": {"mind": -2}}, {"text": "观察其他碎片", "fx": {"xp": 6, "mind": 1}}, {"text": "把它捞走", "trait": "wild", "stat": "agi", "dc": 75, "ok": {"gold": 12, "item": 1}, "bad": {"dmg": 8}}]}, {"name": "域外天魔", "desc": "一头域外天魔的虚影遮天蔽日，发出诱惑的低语：「给我你的灵魂，我送你成神。」", "opts": [{"text": "挥剑斩虚影", "trait": "brave", "stat": "str", "dc": 70, "ok": {"xp": 14, "fate": 1}, "bad": {"mind": -3}}, {"text": "口诵清心咒", "stat": "int", "dc": 60, "ok": {"mind": 2}, "bad": {"mind": -2}}, {"text": "假装应允再反水", "stat": "cha", "dc": 75, "ok": {"gold": 10, "xp": 10}, "bad": {"mind": -4}}]}, {"name": "世界碎片", "desc": "一块破碎的世界碎片落在地上，映出另一个世界的景象——可以钻进去看看。", "opts": [{"text": "钻进去探索", "stat": "per", "dc": 65, "ok": {"gold": 10, "item": 1}, "bad": {"dmg": 7}}, {"text": "把它收进包里", "fx": {"item": 1, "stamina": -1}}, {"text": "观察它怎么运转", "stat": "int", "dc": 60, "ok": {"xp": 8}, "bad": {"mind": -1}}]}, {"name": "诸天之主", "desc": "一道光柱降下，自称「诸天之主」的声音问你：「你想去哪一界？」", "opts": [{"text": "「去最强的世界」", "trait": "brave", "fx": {"xp": 12, "dmg": -4}}, {"text": "「去风景好的世界」", "trait": "good", "fx": {"food": 2, "mind": 2}}, {"text": "「告诉我哪里最赚钱」", "trait": "wise", "stat": "per", "dc": 60, "ok": {"gold": 12}, "bad": {"stamina": -2}}]}], "genshin": [{"name": "风起地", "desc": "风起地的蒲公英在晚风里起舞，一棵巨树下站着个吹笛的少年，笛声很轻。", "opts": [{"text": "静静听笛", "fx": {"mind": 2, "fate": 1}}, {"text": "上前攀谈", "stat": "cha", "dc": 55, "ok": {"gold": 4, "xp": 6}, "bad": {"mind": -1}}, {"text": "学着他的样子吹口哨", "trait": "wild", "fx": {"mind": 1, "stamina": -1}}]}, {"name": "深渊教团", "desc": "几个戴面具的深渊法师正对着一座元素方碑念念有词，方碑在发光。", "opts": [{"text": "打断仪式", "trait": "brave", "stat": "str", "dc": 65, "ok": {"xp": 12, "gold": 8}, "bad": {"dmg": 9}}, {"text": "暗中观察记录", "stat": "per", "dc": 60, "ok": {"xp": 8, "mind": 1}, "bad": {"stamina": -1}}, {"text": "偷他们的法器", "stat": "agi", "dc": 75, "ok": {"gold": 10, "item": 1}, "bad": {"dmg": 7}}]}, {"name": "元素共鸣", "desc": "两种元素在你面前碰撞出奇异的光晕，你隐隐觉得自己的身体在回应它。", "opts": [{"text": "伸手触碰元素", "stat": "int", "dc": 60, "ok": {"xp": 12, "fate": 1}, "bad": {"dmg": 6}}, {"text": "记录元素规律", "fx": {"xp": 8, "mind": 1}}, {"text": "引导元素淬炼武器", "stat": "str", "dc": 65, "ok": {"item": 1}, "bad": {"stamina": -2}}]}, {"name": "尘歌壶", "desc": "路边躺着一只温润的陶壶，壶口飘出一点星光，像个小世界。", "opts": [{"text": "进去看看", "stat": "per", "dc": 60, "ok": {"gold": 8, "item": 1}, "bad": {"mind": -2}}, {"text": "擦亮壶身", "trait": "good", "fx": {"fate": 1, "mind": 1}}, {"text": "抱走", "fx": {"item": 1, "stamina": -1}}]}], "free": [{"name": "空白之地", "desc": "你在一片虚无中醒来，四周什么都没有——只有你自己。", "opts": [{"text": "闭上眼睛冥想", "fx": {"mind": 2, "fate": 1}}, {"text": "大步向前走", "fx": {"depth": 1, "stamina": -1}}, {"text": "原地大喊", "trait": "wild", "fx": {"mind": 1, "xp": 4}}]}]};
const SURV_LIM = {stamina:6, food:10, mind:6};

function renderSurvival(wid){
  const sv=S.surv; if(!sv) return;
  S.nodeId='survival';
  autoSave(); updateHUD();
  const w=worldById(sv.world)||WORLDS[0];
  const v=$('view-survival');
  const day=sv.day;
  const acts=[
    {type:'explore', name:'探索深处', cost:2, desc:'深入「'+w.name+'」，高风险高收益，可能推进世界真相'},
    {type:'gather', name:'搜集物资', cost:1, desc:'找食物、水源和值钱的东西'},
    {type:'fight', name:'战斗狩猎', cost:2, desc:'猎杀「'+(ENEMIES[w.enemy]?ENEMIES[w.enemy].name:(w.enemy||'怪物'))+'」，拿经验与战利品'},
    {type:'social', name:'与人交往', cost:1, desc:'打听消息、交朋友，可能收获意外'},
    {type:'craft', name:'制作 / 做饭', cost:1, desc:'花力气把物资做成补给（+饱食）'},
    {type:'rest', name:'休息调整', cost:0, desc:'恢复体力与精神'}
  ];
  const actBtns = acts.map(a=>{
    const disabled = '';  // 取消限制：体力再低也能放手一搏，真正的大侠不怕苦
    return '<div class="surv-act" id="sv-act-'+a.type+'"'+disabled+'><b>'+a.name+'</b><span>'+a.desc+'</span><span style="color:#7fe0d0;margin-top:4px">体力 -'+a.cost+'</span></div>';
  }).join('');
  const bars=[
    {k:'体力', v:sv.stamina, max:SURV_LIM.stamina},
    {k:'饱食', v:sv.food, max:SURV_LIM.food},
    {k:'精神', v:sv.mind, max:SURV_LIM.mind},
    {k:'生命', v:S.hp, max:S.maxHp},
    {k:'探索深度', v:sv.depth, max:3}
  ].map(b=>'<div class="surv-bar'+(b.v<=b.max*0.25?' low':'')+'"><b>'+b.k+'</b><span class="sval">'+Math.max(0,b.v)+' / '+b.max+'</span></div>').join('');
  const evHtml = sv.event ? (
    '<div class="surv-ev"><div class="ev-name">⚡ '+esc(sv.event.name)+'</div><div class="ev-desc">'+esc(sv.event.desc)+'</div>'+
    sv.event.opts.map((o,idx)=>'<div class="surv-opt" id="sv-opt-'+idx+'">'+esc(o.text)+'</div>').join('')+'</div>'
  ) : '';
  const best=S.survBest[sv.world]||0;
  const isEnd=(sv.state==='cleared');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">生存沙盒 · 第 ${day} 天</div>
      <div class="scene-title">在「${esc(w.name)}」活下去</div>
      <div class="scene-tagline">没有必须完成的主线——活下去，就是你的主线。${esc(w.special||'')} ｜ 本世界历史最佳存活 ${best} 天</div>
      <div class="surv-bars">${bars}</div>
      ${isEnd?('<div class="surv-ev"><div class="ev-name">🏆 命运结局</div><div class="ev-desc">'+esc(sv.destinyTxt||'你已抵达这个世界的命运终点。')+'</div></div>'):''}
      ${evHtml}
      ${(sv.event||isEnd)?'':('<div class="surv-acts-wrap">'+actBtns+'</div>')}
      <div class="surv-foot">
        <button data-action="survRetire">🏠 归隐 · 结算本次生存</button>
        <button data-action="survBack">◀ 返回世界入口</button>
      </div>
      <div class="hint">每天做一件事：探索更深、搜集食物、狩猎变强、与人结缘——每件事都可能撞见随机事件。深度满 3 后继续探索，将触及这个世界的命运结局。体力不足就去休息，饱食归零会掉血。</div>
    </div>`;
  showView('survival');
  if(sv.event && !isEnd){
    sv.event.opts.forEach((o,idx)=>{
      const el=$('sv-opt-'+idx); if(el) el.onclick=()=>survChoose(idx);
    });
  } else {
    acts.forEach(a=>{ const el=$('sv-act-'+a.type); if(el) el.onclick=()=>survAct(a.type); });
  }
}
function survStart(wid){
  S.surv={world:wid, day:1, stamina:SURV_LIM.stamina, food:6, mind:SURV_LIM.mind, depth:0, state:'alive', event:null};
  if(!S.wsVars) S.wsVars={};
  if(!S.wsVars[wid]) S.wsVars[wid]={good:0,brave:0,wise:0,wild:0,last:''};
  const w=worldById(wid);
  S.surv.intro = (w&&w.intro)?w.intro:('你踏入了'+w.name+'。活下去，就是一切。');
  renderSurvival(wid);
}
function survBack(){ const _w=S.surv?S.surv.world:(S._survBackWid||WORLDS[0].id); S.surv=null; renderWorldIntro(_w); }
function survAct(type){
  const sv=S.surv; if(!sv||sv.event) return;
  const w=worldById(sv.world)||WORLDS[0];
  const costs={explore:2, gather:1, fight:2, social:1, craft:1, rest:0};
  const cost=costs[type]||1;
  sv.stamina=Math.max(0,sv.stamina-Math.max(1,Math.floor(cost/2)));  // 体力消耗减半，探索更尽兴
  // 触发随机事件：行动类型加权 + 世界专属优先
  const pool = _rngNext()<0.62 ? (WORLD_SURV[sv.world]||WORLD_SURV.free) : SURV_COMMON;
  let evt;
  if(type==='rest'){ evt=survRestEvent(); }
  else if(type==='fight'){ evt=survFightEvent(w); }
  else if(type==='explore' && sv.depth>=3 && _rngNext()<0.8){ survDestiny(); return; }
  else if(type==='explore'){ evt=survExploreEvent(w); }
  else if(type==='gather'){ evt=survGatherEvent(w); }
  else if(type==='social'){ evt=survSocialEvent(w); }
  else if(type==='craft'){ evt=survCraftEvent(); }
  if(!evt) evt = pool[Math.floor(_rngNext()*pool.length)];
  sv.event = evt;
  renderSurvival(sv.world);
}
function survRestEvent(){
  return {name:'休整一夜', desc:'你找了个安稳的地方休息，把这一天还给了自己。', opts:[
    {text:'安心睡一觉（恢复体力+3、精神+1）', fx:{stamina:3, mind:1}},
    {text:'睡醒后出门夜巡（少量探索）', fx:{stamina:2, gold:2, xp:2}},
    {text:'给老朋友写信（聊以自慰）', trait:'good', fx:{mind:2, fate:1}}
  ]};
}
function survFightEvent(w){
  const enemy=(ENEMIES[w.enemy]?ENEMIES[w.enemy].name:(w.enemy||'怪物'));
  return {name:'遭遇 '+enemy, desc:'一只'+enemy+'拦住了去路，獠牙毕露，战或不战由你。', opts:[
    {text:'正面应战', stat:'str', dc:65, ok:{xp:12, gold:8, hp:-3}, bad:{dmg:10}},
    {text:'巧取——设陷阱阴它', stat:'per', dc:65, ok:{xp:8, gold:6}, bad:{dmg:6}},
    {text:'绕道避开', fx:{stamina:-1, mind:1}}
  ]};
}
function survExploreEvent(w){
  return {name:'深处的动静', desc:'你向'+w.name+'的深处摸进，'+(w.special||'一切都充满未知')+'——前方有危险，也有机遇。', opts:[
    {text:'大胆深入', stat:'per', dc:65, ok:{depth:1, gold:8, xp:8}, bad:{dmg:8, mind:-1}},
    {text:'谨慎探查，步步为营', fx:{depth:1, stamina:-1, xp:4}},
    {text:'此行已够，折返休整', fx:{stamina:2, mind:1}}
  ]};
}
function survGatherEvent(w){
  return {name:'搜寻补给', desc:'你在附近翻找起来，'+(w.loot?'听说这附近出产「'+w.loot+'」':'能找到些口粮')+'。', opts:[
    {text:'仔细搜刮', stat:'per', dc:50, ok:{food:2, gold:5}, bad:{food:1, stamina:-1}},
    {text:'顺手牵羊', stat:'agi', dc:70, ok:{gold:8, item:1, stolen:1}, bad:{dmg:5, stolen:1}},
    {text:'只捡最值钱的', fx:{gold:3, stamina:-1}}
  ]};
}
function survSocialEvent(w){
  return {name:'萍水相逢', desc:'你遇到一个'+(w.name)+'的本地人，对方上下打量你。', opts:[
    {text:'上前攀谈，套点情报', stat:'cha', dc:55, ok:{xp:6, gold:3, mind:1}, bad:{mind:-1}},
    {text:'出手相助', trait:'good', fx:{fate:1, mind:2}},
    {text:'保持距离，擦肩而过', fx:{stamina:-1}}
  ]};
}
function survCraftEvent(){
  return {name:'生火做饭', desc:'你架起锅，把手头的物资做成了一顿热乎的饭。', opts:[
    {text:'做顿丰盛的（饱食+3）', fx:{food:3, stamina:-1}},
    {text:'做点干粮带上（饱食+2）', fx:{food:2}},
    {text:'顺便磨一磨武器（经验+）', fx:{food:1, xp:4, stamina:-1}}
  ]};
}
function survDestiny(){
  const sv=S.surv;
  const w=worldById(sv.world);
  const top=wsTopTrait(sv.world);
  const ending=(WORLD_ENDINGS&&WORLD_ENDINGS[sv.world]&&top&&WORLD_ENDINGS[sv.world][top])||(WORLD_ENDINGS&&WORLD_ENDINGS[sv.world]&&WORLD_ENDINGS[sv.world].good);
  let txt='你终于走到了「'+w.name+'」的尽头。';
  if(ending&&ending.text) txt+=' '+ending.text;
  const first=(S.survCleared||[]).indexOf(sv.world)<0;
  if(first) S.survCleared.push(sv.world);
  S.fate=(S.fate||0)+(first?3:0);
  S.surv.state='cleared';
  S.surv.destinyTxt=txt;
  renderSurvival(sv.world);
}
function survChoose(idx){
  const sv=S.surv; const evt=sv.event; if(!evt) return;
  const o=evt.opts[idx]; if(!o) return;
  sv.event=null;
  const notes=[];
  if(o.trait){ const t=wsTraitOf(o.trait); if(t){ if(!S.wsVars[sv.world])S.wsVars[sv.world]={good:0,brave:0,wise:0,wild:0,last:''}; S.wsVars[sv.world][t]++; S.wsVars[sv.world].last=o.trait; notes.push('倾向·'+t+'+1'); } }
  let fx=o.fx||{};
  if(o.stat){
    const r=survRoll(o.stat, o.dc||60);
    if(r==='pass'||r==='great'){ fx=o.ok||{}; notes.push(r==='great'?'大成功':'成功'); }
    else { fx=o.bad||{}; notes.push(r==='fumble'?'大失败':'失败'); }
  }
  survApply(fx, notes);
  survNight();
}
function survRoll(stat, dc){
  const st=S.stats[stat]||0;
  const d=Math.floor(_rngNext()*100)+1;
  const total=st*2+d;
  return total>=dc+30?'great':(total>=dc?'pass':(total>=dc-20?'fail':'fumble'));
}
function survApply(fx, notes){
  const sv=S.surv; if(!fx) return;
  if(fx.gold) S.gold=Math.max(0,S.gold+fx.gold);
  if(fx.xp) gainXp(fx.xp);
  if(fx.fate) S.fate=(S.fate||0)+fx.fate;
  if(fx.hp) S.hp=Math.min(S.maxHp,S.hp+fx.hp);
  if(fx.dmg){ S.hp=Math.max(0,S.hp-fx.dmg); notes.push('受伤 -'+fx.dmg); }
  if(fx.stamina) sv.stamina=Math.max(0,Math.min(SURV_LIM.stamina,sv.stamina+fx.stamina));
  if(fx.food) sv.food=Math.max(0,Math.min(SURV_LIM.food,sv.food+fx.food));
  if(fx.mind) sv.mind=Math.max(0,Math.min(SURV_LIM.mind,sv.mind+fx.mind));
  if(fx.depth) sv.depth=Math.max(0,Math.min(3,sv.depth+fx.depth));
  if(fx.item) S.items=(S.items||[]).concat(['神秘收获']);
  if(fx.stolen) sv.mem=(sv.mem||{}), sv.mem.stolen=true;
  if(notes.length) sv.lastNote=notes.join(' · ');
  if(S.hp<=0){ survDie(); }
}
function survNight(){
  const sv=S.surv;
  if(!sv||sv.state!=='alive') return;
  // 夜晚结算：扣饱食、体力微回
  sv.food=Math.max(0,sv.food-1);
  sv.stamina=Math.min(SURV_LIM.stamina, sv.stamina+1);
  if(sv.food<=0){ sv.lastNote=(sv.lastNote?sv.lastNote+' · ':'')+'饥肠辘辘——但异世界的风喂饱了你的意志，无碍。'; }
  if(sv.mind<=0){ sv.mind=1; sv.lastNote=(sv.lastNote?sv.lastNote+' · ':'')+'精神濒临极限——深呼吸，黎明总会来。'; }
  sv.day++;
  if(S.hp<=0){ survDie(); return; }
  renderSurvival(sv.world);
}
function survRetire(){
  const sv=S.surv; if(!sv) return;
  const days=Math.max(1,sv.day-1);
  const fate=Math.max(1,Math.floor(days/3));
  S.fate=(S.fate||0)+fate;
  if(!S.survBest) S.survBest={};
  S.survBest[sv.world]=Math.max(S.survBest[sv.world]||0, days);
  const oldW=sv.world;
  const txt='你在「'+(worldById(oldW)||{}).name+'」安稳度过了 '+days+' 天。归隐结算：命运点 +'+fate+'（可永久保留）。';
  S.surv=null;
  S._survBackWid=oldW;
  S._survMsg=txt;
  renderWorldIntro(oldW);
}
function survDie(){
  const sv=S.surv; if(!sv) return;
  const days=Math.max(1,sv.day-1);
  if(!S.survBest) S.survBest={};
  S.survBest[sv.world]=Math.max(S.survBest[sv.world]||0, days);
  S.gold=Math.floor(S.gold*0.8);
  const oldW=sv.world;
  S.surv=null;
  S._survBackWid=oldW;
  S._survMsg='你在「'+(worldById(oldW)||{}).name+'」坚持了 '+days+' 天，虽倒在异世界，金币却几乎全数护在怀中（仅失两成），回响碎片与生存纪录完整保留——死亡不是终点，是下一次轮回的开场。';
  renderWorldIntro(oldW);
}

function renderSimulator(){
  S.nodeId='simulator';
  updateHUD();
  const v=$('view-worlds');
  const done = S.worldsCleared.length;
  let html = `<div class="panel">
    <div class="scene-chap">世界模拟器 · 第 ${S.run} 周目</div>
    <div class="scene-title">世界模拟器（搜打撤训练场）</div>
    <div class="scene-tagline">想练手？想刷资源？直接进模拟器——不进剧情、不选外挂，进去就搜，搜完就撤，纯粹练胆量。</div>
    <div class="story">黑塔帮把「万界冒险」的通道改装成了<b>模拟器</b>：不挑外挂、不演剧情，纯粹搜打撤——搜索 → 收获 / 遭遇 / 陷阱 → 撤离评级。\n\n适合：练手、刷金币、刷特色产物、测新队友。进去满状态，搜到上限自动撤离——收益几乎全数保住，模拟器一样厚道。</div>
    <div class="world-grid">`;
  WORLDS.forEach(w=>{
    const locked = done < w.unlock;
    const cleared = S.worldsCleared.includes(w.id);
    const diffTxt = ['','低危','中危','高危'][w.diff];
    const diffCls = 'diff-'+w.diff;
    html += `<div class="wcard ${locked?'locked':''}" data-id="${w.id}">
      ${cleared?'<div class="w-done">✓ 已征服</div>':'<div class="w-diff '+diffCls+'">'+diffTxt+'</div>'}
      <div class="w-style">${esc(w.style)}</div>
      <div class="w-name">${esc(w.name)}</div>
      <div class="w-desc">${esc(w.desc)}</div>
      <div class="w-reward">${locked? '🔒 需先征服 '+w.unlock+' 个世界':'模拟器 · 可反复进入刷资源<br>探索上限 '+ (6+w.diff*2) +' 次 · 特色产物掉落'}</div>
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="sim-back"><span class="c-tag">【返回】</span>返回万界冒险枢纽</div>
    </div></div>`;
  v.innerHTML = html;
  showView('worlds');
  $('view').scrollTop=0; window.scrollTo({top:0});
  document.querySelectorAll('#view-worlds .wcard').forEach(cd=>{
    cd.onclick=()=>{
      const w=worldById(cd.dataset.id);
      if(S.worldsCleared.length < w.unlock) return;
      S.externals = [];
      startOperation(w.id);
    };
  });
  $('sim-back').onclick=()=>renderHub();
}

function startOperation(worldId){
  const w = worldById(worldId) || WORLDS[0];
  // 出征补给：状态全满（每次进入世界状态恢复正常）
  S.hp = S.maxHp; S.mp = S.maxMp;
  if(hasBooster('cheat')){ S.hp = Math.min(S.maxHp, S.hp + Math.round(S.maxHp*0.3)); }
  updateHUD();
  const limit = 6 + w.diff*2;
  const log = [
    `—— 万界冒险 · ${w.name} ——`,
    `目标世界：${w.style}「${w.name}」`,
    '黑塔帮替你备好了出征补给：生命、法力全满。',
    '这个世界是一座敞开的箱庭——想搜几处搜几处，想搜多久搜多久。但搜得越深，世界越凶。',
    `探索上限 ${limit} 次：搜满即自动撤离，收获几乎全数保得住。`
  ];
  if(S.externals && S.externals.length){
    log.push('✨ 携带外挂：'+S.externals.map(id=>{const b=boosterById(id);return b?b.icon+b.name:id;}).join('、'));
  }
  if(w.intro) log.push(w.intro);
  log.push(w.search);
  OP = {
    phase:'explore', steps:0, hot:0, found:0, collected:[], tags:[], world:w,
    limit: limit, _san:100,
    log: log
  };
  if(hasBooster('word') && !OP.tags.includes('词条·丰收')) OP.tags.push('词条·丰收');
  // 词条工作台：已装备的「丰收/警觉/洞察」词条在本场探索生效
  equippedTagsList().forEach(t=>{
    if(t.fx==='gold' && !OP.tags.includes('词条·丰收')) OP.tags.push('词条·丰收');
    if(t.fx==='calm' && !OP.tags.includes('词条·警觉')) OP.tags.push('词条·警觉');
    if(t.fx==='insight' && !OP.tags.includes('词条·洞察')) OP.tags.push('词条·洞察');
  });
  S.nodeId='operation';
  updateHUD();
  renderOperation();
}
function opPhaseIndex(){
  if(OP.phase==='explore'||OP.phase==='combat') return 0;
  if(OP.phase==='withdraw'||OP.phase==='withdrawing') return 1;
  return 2;
}
function renderOperation(){
  const v = $('view-operation');
  const w = OP.world;
  let body='';
  if(OP.phase==='combat'){
    body = `<div class="notice op-danger">⚠ 遭遇战！「${esc(w.name)}」的守卫朝你扑了过来——</div>`;
  } else if(OP.phase==='explore'){
    const danger = OP.steps >= OP.limit;
    const warn = OP.steps >= Math.ceil(OP.limit*0.6);
    const pct = Math.min(100, Math.round(OP.steps/OP.limit*100));
    const hotPct = Math.min(100, OP.hot*12);
    body = `
      <div class="op-progress">
        <div class="op-prog-row"><span class="opr-label">探索</span>
          <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
          <span class="opr-num">${OP.steps}/${OP.limit}</span></div>
        <div class="op-prog-row"><span class="opr-label">警觉</span>
          <div class="prog-bar hot"><div class="prog-fill" style="width:${hotPct}%"></div></div>
          <span class="opr-num">${OP.hot*10}%</span></div>
      </div>
      ${warn? `<div class="notice ${danger?'op-danger':'op-warn'}">${danger? '⚠ 已达探索极限——世界残响正在锁定你！':'⚠ 世界已对你起了杀意——再搜下去，撤离会更凶险！'}</div>`:''}
      <div class="op-treasure">${OP.collected.length? '🎒 已收获：'+OP.collected.join('、') : '🎒 暂无收获——搜遍各处，看看能捞到什么。'}</div>
      ${OP.found>0? `<div class="op-treasure" style="color:var(--cyan)">🔍 已锁定残响线索 ×${OP.found}（撤离奖励加成）</div>`:''}
      ${OP.tags.length? `<div class="op-treasure" style="color:#d7a7ff;border-color:rgba(215,167,255,.35);background:rgba(90,50,140,.15)">🧬 临时词条：${OP.tags.join('、')}（本次探索内生效）</div>`:''}
      <div class="choices" id="op-choices">
        <div class="choice" id="op-search"><span class="c-tag">${danger?'【强制撤离】':'【搜索】'}</span>${danger? '立刻离开这个愤怒的世界' : '探索一处区域<span class="c-desc">随机：收获 / 遭遇 / 风险 · 剩 '+(OP.limit-OP.steps)+' 次</span>'}</div>
        ${!danger? `<div class="choice" id="op-withdraw"><span class="c-tag">【撤离】</span>带着收获离开<span class="c-desc">敏捷判定 · 结算本次收获</span></div>`:''}
      </div>`;
  } else if(OP.phase==='withdrawing'){
    body = `<div class="notice">正在撤离……</div>`;
  } else {
    const r = OP.result||{title:'行动结束',good:false,text:''};
    body = `<div class="op-result ${r.good?'good':'bad'}">
      <div class="scene-title" style="font-size:18px;margin-bottom:8px">${esc(r.title)}</div>
      <div class="story" style="white-space:pre-wrap">${esc(r.text)}</div>
    </div>
    <div class="choices" id="op-choices"><div class="choice" id="op-done"><span class="c-tag">【返回】</span>返回任务板 / 主线</div></div>`;
  }
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">箱庭探索 · ${esc(w.style)} · 第 ${S.run} 周目</div>
      <div class="scene-title">箱庭 · ${esc(w.name)}</div>
      <div class="scene-tagline">这个世界的碎片散落在各处——搜索，收获，或者被它咬一口。搜到极限还不撤？后果自负。</div>
      <div class="dice-log" id="dice-log"></div>
      <div class="op-log">${OP.log.map(l=>esc(l)).join('\n')}</div>
      ${body}
    </div>`;
  showView('operation');
  // 分别绑定所有按钮，避免「只绑第一个」导致撤离/结算按钮没反应
  const _bindOp = (id, fn)=>{ const b=$(id); if(b) b.onclick = fn; };
  _bindOp('op-search', ()=>{ if(OP.steps>=OP.limit) opForceWithdraw(); else opExplore(); });
  _bindOp('op-withdraw', ()=>opWithdraw());
  _bindOp('op-done', ()=>{ OP=null; renderWorlds(); });
  $('view').scrollTop=0; window.scrollTo({top:0});
}
function opExplore(){
  OP.steps++;
  OP.hot++;
  const w = OP.world;
  OP.log.push(`—— 探索 第 ${OP.steps}/${OP.limit} 处 ——`);
  // 词条流玩法：持有的临时词条会改写探索规则（词条即力量）
  const tagCalm = OP.tags.includes('词条·警觉');
  const tagInsight = OP.tags.includes('词条·洞察');
  // 随机结果：随警觉度（搜索次数）调整，搜得越深，遭遇与损失概率越高；「词条·警觉」可压制风险
  const r = rand(100);
  if(w.id==='guimi'){ OP._san = Math.max(0, OP._san - 4); if(OP._san<70 && !OP._loSanWarn){ OP._loSanWarn=true; OP.log.push('【诡秘之都】理智跌破 70——你开始“看见”雾里那些不该存在的东西。灵视开启：宝物更近，疯狂也更近。'); } }   // 「诡秘·灵视」
  const encRate = tagCalm ? Math.floor((24 + OP.hot*2)/2) : (24 + OP.hot*2);   // 遭遇战：24%→46%
  const trapRate = tagCalm ? Math.floor((6 + OP.hot)/2) : (6 + OP.hot);         // 损失陷阱：6%→16%
  const loSan = w.id==='guimi' && OP._san<70;
  if(r < encRate + (loSan?15:0)){
    if(w.id==='sekiro' && rand(100)<35){
      // 【苇名国 · 忍义潜杀】：阴影中一击毙命，不触发战斗
      const g = 10 + w.diff*4; S.gold += g; updateHUD();
      OP.log.push(`【忍义潜杀】你自阴影中现身，割喉而回——「${w.name}」的守卫甚至没来得及反应。战利品 +${g} 金币。`);
      renderOperation();
    } else { opExploreFight(); }
    return;
  }
  if(r < encRate + trapRate){ opExploreTrap(); return; }
  opExploreLoot(tagInsight);
}
function opExploreLoot(tagInsight){
  const w = OP.world;
  const loSan = w.id==='guimi' && OP._san!==undefined && OP._san<70;
  const r = tagInsight ? rand(70) : (loSan ? rand(85) : rand(100));  // 「词条·洞察」/诡秘「灵视」把收获区扩大
  let line='';
  if(w.id==='pet' && rand(100)<30){
    // 【精灵大陆 · 御兽收服】：遭遇野生灵兽，掷骰收服
    if(rand(100)<60){
      OP._pet = true;
      line = '一只雷光幼犬从草丛里探出脑袋，好奇地蹭了蹭你的裤脚——【御兽成功】它决定跟着你！本世界战斗开场，它会先助你一记雷光爪。';
      OP.collected.push('灵兽·雷光幼犬');
    } else {
      OP.log.push('你惊动了草丛里酣睡的野生灵兽——它龇牙朝你扑了过来！');
      updateHUD(); renderOperation(); opExploreFight(); return;
    }
  }
  if(r < (hasBooster('drop') ? 75 : 42)){
    // 特色世界产物（「无限掉落」外挂：收获概率从 42% 提到 62%）
    let t = drawTreasure(w);
    if(hasBooster('gold') && t.kind!=='item' && rand(100)<60){ const eqs = worldTreasure(w).filter(x=>x.kind==='item'); if(eqs.length) t = eqs[rand(eqs.length)]; } // 「金色传说」外挂：更易掉落装备
    line = grantTreasure(t, w);
    OP.collected.push(t.n);
    if(hasBooster('drop')){ S.gold += 8; updateHUD(); line += ' 【无限掉落】满地宝光，额外 +8 金币。'; }
    if(hasBooster('sign')){ S.gold += 12; gainXp(5); updateHUD(); line += ' 【签到系统】收获再 +12 金币、+5 经验。'; }
  } else if(r < 64){
    let g = 6 + rand(10) + w.diff*3;
    if(hasBooster('sign')){ g += 12; line = '【签到系统】触发签到奖励：'; }
    if(OP.tags.includes('词条·丰收')){ g = Math.floor(g*2); line = '【词条·丰收】发动：'; }
    S.gold += g; updateHUD();
    line = (line||'') + `你在一处废墟里翻出一些值钱的东西——金币 +${g}。`;
  } else if(r < 78){
    const it = rand(100)<50? 'potion' : 'mpotion';
    const itName = it==='potion'? '回响药剂' : '灵气药剂';
    if(S.items.includes(it)){ const g=8+rand(6); S.gold+=g; line = `你找到一瓶${itName}，但背包里已有——折换成金币 +${g}。`; }
    else { S.items.push(it); line = `你在一处隐蔽角落找到一瓶${itName}。`; }
  } else if(r < 90){
    if(rand(100)<60){ S.fate++; updateHUD(); line = `你在残骸中拾到一枚命运币——命运点 +1。`; }
    else if(tagInsight){ S.fate++; updateHUD(); line = `【词条·洞察】你一眼看破了此处的气运流向——命运点 +1。`; }
    else { const g=10+rand(10); S.gold+=g; updateHUD(); line = `你摸到一个装满金币的旧钱袋——金币 +${g}。`; }
  } else if(r < 96){
    // 词条流：随机获得一枚「词条」——存入词条工作台背包（死亡不掉落），可在角色面板【词条工作台】装备生效
    const tagPool = ['harvest','alert','insight','tough','rage'];
    const pick = tagPool[rand(tagPool.length)];
    const tg = tagById(pick);
    if(grantTag(pick, true)){
      line = `你触碰到一处规则裂缝，获得词条「${tg.n}」——${tg.desc}！已存入词条工作台背包（死亡不掉落）。`;
      if(OP.tags.indexOf(tg.n)<0 && (tg.fx==='gold'||tg.fx==='calm'||tg.fx==='insight')) OP.tags.push(tg.n);
    } else {
      const g=10+rand(8); S.gold+=g; updateHUD();
      line = `词条背包已满，规则裂缝化作金币洒落——金币 +${g}。`;
    }
  } else {
    // 残响线索：积累可提升撤离奖励（联动）
    OP.found += (S.talents.includes('mem')? 2 : 1);   // 「过目不忘」额外看破 1 条隐藏情报
    line = `你在这片区域的深处，锁定了一道「残响线索」——这是「${w.name}」独有的秘密，记下了。`;
    if(S.talents.includes('mem')) line += ' 「过目不忘」：你连残响的底层代码都读到了，额外记下 1 条情报！';
  }
  OP.log.push(line);
  updateHUD();
  renderOperation();
}
function opExploreFight(){
  const w = OP.world;
  OP.phase = 'combat';
  OP.log.push(`惊动了「${w.name}」的守卫——它朝你扑了过来！`);
  OP.log.push('（战斗胜利后，可继续探索或随时撤离）');
  renderOperation();
  setTimeout(()=>opCombat(true), 800);
}
function opExploreTrap(){
  const w = OP.world;
  const r = rand(100);
  let line='';
  if(r < 18 && OP.collected.length){
    // 丢失一件收集物，但被同伴机敏地捡回一半价值
    const lost = OP.collected.splice(rand(OP.collected.length), 1)[0];
    const back = 5 + w.diff*2; S.gold += back; updateHUD();
    line = `你踩中一处世界裂缝的陷阱——「${lost}」脱手而出，好在老练的队友替你捞回折价 ${back} 金币。`;
  } else if(r < 50){
    const l = Math.max(1, Math.floor((4 + rand(5) + w.diff) * (tagCalm?0.5:1)));
    S.gold = Math.max(0, S.gold - l); updateHUD();
    line = `几个游荡的残响偷摸了你一把——损失不多，金币 -${l}（有惊无险）。`;
  } else {
    S.hp = Math.max(1, S.hp - Math.max(2, Math.floor((8 + w.diff*3)/2))); updateHUD();
    line = `一处崩塌的残响擦过你的肩——小伤而已，生命 -${Math.max(2, Math.floor((8 + w.diff*3)/2))}。`;
  }
  OP.log.push(line);
  renderOperation();
}
function opCombat(isExplore){
  startCombat(OP.world.enemy, null, 'death', {opMode:true, opBonus:0, opExplore:!!isExplore});
}
function opWorldReward(){
  const w = OP.world;
  const first = !S.worldsCleared.includes(w.id);
  if(first) S.worldsCleared.push(w.id);
  /* —— 第三十一轮：梯度成就（困难档）通关判定 —— */
  if(first){
    if(!S._runDeath) grantAch('deathless-run');                                    // 一命通关
    if(!S._rerollsThisRun) grantAch('nofate-1');                                   // 顺天而行（零重掷）
    if((S.talents||[]).length>0 && (S.talents||[]).every(function(t){ var g=TALENTS.find(function(x){return x.id===t;}); return g && (g.grade==='D'||g.grade==='C'); })) grantAch('dgrade-clear');  // 白手起家
    S._clsClears = S._clsClears||{}; S._clsClears[S.cls]=(S._clsClears[S.cls]||0)+1;
    if(S._clsClears[S.cls]>=3) grantAch('solo-3');                                 // 独行侠
  }
  const got=[];
  if(w.reward.type==='skill'){
    if(!S.skillPool.includes(w.reward.id)){ S.skillPool.push(w.reward.id); got.push(`技能「${w.reward.name}」`); }
  } else if(w.reward.type==='equip'){
    if(!S.items.includes(w.reward.id)){ S.items.push(w.reward.id); got.push(`装备「${w.reward.name}」`); }
  }
  if(w.mate && first && recruitTeammate(w.mate)){
    const m = teammateById(w.mate);
    got.push(`强力队友「${m? m.name : w.mate}」`);
  }
  return {got, first};
}
/* 国运世界：撤离成功结算时额外一次「国运抽卡」（国运流特色玩法：举国气运，吉凶一念） */
function guoyunDraw(){
  const pool = [
    {n:'上上签 · 国运加身', good:true,  f:()=>{ S.gold+=20; updateHUD(); return '举国气运加身，战利品翻倍入库——金币 +20。'; }},
    {n:'中吉 · 祥瑞临门',  good:true,  f:()=>{ S.items.push('potion'); updateHUD(); return '国运护佑，你捡到一瓶回响药剂。'; }},
    {n:'小吉 · 顺遂平安',  good:true,  f:()=>{ const h=Math.min(S.maxHp-S.hp,10); S.hp+=h; updateHUD(); return '气运流转，暗伤愈合——生命 +'+h+'。'; }},
    {n:'凶 · 国运反噬',    good:false, f:()=>{ S.hp=Math.max(1,S.hp-10); updateHUD(); return '国运反噬，你遭了一记暗伤——生命 -10。'; }},
    {n:'大凶 · 天罚降世',  good:false, f:()=>{ const l=Math.min(S.gold,20); S.gold-=l; updateHUD(); return '天罚降世，气运溃散——金币 -'+l+'。'; }}
  ];
  const c = pool[rand(pool.length)];
  return '【国运抽卡】'+c.n+'：'+c.f();
}
function opWithdrawFromCombat(){
  if(!CB) return;
  combatAutoStop();
  combatLog('你且战且退，尝试摆脱这个世界的守卫……', 'pl');
  const res = runCheck('agi', 55, '撤离 · 突围');
  if(res.success){
    OP.log.push(`【骰】撤离：1d100 = ${res.roll} = ${res.total} ／ 难度 55　判定成功`);
    OP.log.push('你甩开守卫，重新潜入这片箱庭的阴影中。');
  } else {
    S.hp = Math.max(1, S.hp-10); updateHUD();
    OP.log.push(`【骰】撤离：1d100 = ${res.roll} = ${res.total} ／ 难度 55　判定失败`);
    OP.log.push('突围失败——你挨了一记重击才脱身，狼狈地退回阴影里。');
  }
  CB = null;
  OP.phase = 'explore';
  renderOperation();
}
function opWithdraw(){
  OP.phase = 'withdrawing';
  renderOperation();
  const w = OP.world;
  const dc = 42 + Math.min(OP.steps*2, 20);
  const res = runCheck('agi', dc, '撤离 · 离开战区');
  setTimeout(()=>{
    OP.log.push(`【骰】撤离：1d100 = ${res.roll}${res.mod>0?'+'+res.mod:''} = ${res.total} ／ 难度 ${dc} ${res.success?'　判定成功':'　判定失败'}`);
    if(res.success){ opWithdrawSuccess(false); }
    else { opWithdrawFail(false); }
    OP.phase = 'done';
    renderOperation();
  }, 700);
}
function opForceWithdraw(){
  OP.phase = 'withdrawing';
  renderOperation();
  const w = OP.world;
  const dc = 58 + Math.min(OP.steps, 12);
  const res = runCheck('agi', dc, '强制撤离 · 强行突围');
  setTimeout(()=>{
    OP.log.push(`【骰】强制撤离：1d100 = ${res.roll}${res.mod>0?'+'+res.mod:''} = ${res.total} ／ 难度 ${dc} ${res.success?'　判定成功':'　判定失败'}`);
    if(res.success){ opWithdrawSuccess(true); }
    else { opWithdrawFail(true); }
    OP.phase = 'done';
    renderOperation();
  }, 700);
}
/* 撤离结算：主动 / 强制 */
function opWithdrawSuccess(forced){
  const w = OP.world;
  const rw = opWorldReward();
  let goldGain = 25 + (rw.first? w.base : 0);
  // 联动：搜得越深、残响线索越多，奖励越厚
  goldGain += OP.found * 4;
  // 副本流评分：探索深度 × 残响线索 → 副本评级，及时撤离吃满加成；强制撤离评级降档
  const rateMap = {S:15, A:10, B:5, C:0};
  const rating = OP.found>=3 ? 'S' : OP.steps>=Math.ceil(OP.limit*0.7) ? 'A' : OP.steps>=Math.ceil(OP.limit*0.4) ? 'B' : 'C';
  const finalRating = forced ? (rating==='S'?'A': rating==='A'?'B': rating==='B'?'C':'C') : rating;
  const rateBonus = rateMap[finalRating];
  goldGain += rateBonus;
  if(forced) goldGain = Math.floor(goldGain*0.92);  // 强制撤离也只折损一成，绝大多数战利品安全带回家
  if(hasBooster('gold')) goldGain = Math.floor(goldGain*1.4);  // 「金色传说」外挂：撤离奖励 +40%
  if(hasTagFx('loot')) goldGain = Math.floor(goldGain*1.5);      // 「词条·聚宝」：撤离奖励 +50%
  if(hasTagFx('omni')) goldGain = Math.floor(goldGain*1.15);      // 「词条·万般」：撤离奖励 +15%
  if(S.talents.includes('panel')) goldGain = Math.floor(goldGain*2);   // 「任务面板」：支线（跨世界任务）奖励翻倍
  if(hasBooster('sign')) goldGain += 20;                                // 「签到系统」：坚持撤离也有签到奖金
  S.gold += goldGain;
  gainXp(Math.round(10 + w.base*0.4));                                  // 撤离获得世界经验（受「升级加速」外挂 +50%）
  const got=[];
  if(w.id==='hollow' && S._hollowSoul){ const back=Math.floor(S._hollowSoul/2); S.gold+=back; S._hollowSoul=0; got.push('失落的魂 · 回魂 +'+back); }   // 【圣巢深渊 · 回魂】：魂归原位
  if(w.id==='guimi' && OP._san!==undefined && OP._san<100){ const ins=Math.floor((100-OP._san)/8); goldGain+=ins; S.gold+=ins; got.push('灵视情报 +'+ins+' 金'); }   // 【诡秘之都 · 理智结算】：用掉的理智换来的灵视情报
  if(rw.got.length) got.push(rw.got[0]);
  if(!S.items.includes('memcard') && rand(100)<60){ S.items.push('memcard'); got.push('记忆卡'); }
  if(rand(100)<45){ S.items.push('coin'); got.push('命运币'); }
  updateHUD();
  OP.log.push(w.loot);
  if(rw.first && rw.got.length) OP.log.push(`【首次完成「${w.name}」】获得 ${rw.got.join('、')}！`);
  let guoyunTxt='';
  if(w.guoyun){ const gy=guoyunDraw(); guoyunTxt='\n'+gy; OP.log.push(gy); }
  if(OP.found>0) OP.log.push(`残响线索 ${OP.found} 条，撤离奖励加成 ${OP.found*4} 金币。`);
  OP.log.push(`【副本评分】${finalRating} 级 —— 探索 ${OP.steps}/${OP.limit} 处，评级奖金 +${rateBonus} 金币。`);
  OP.log.push('你带着战利品扬长而去，身后传来世界残响的低鸣。');
  const collectedTxt = OP.collected.length? '\n【特色收获】'+OP.collected.join('、') : '';
  const clueTxt = OP.found? '\n【残响线索】'+OP.found+' 条 → 撤离奖励加成' : '';
  OP.result = {
    title:(forced? '仓皇突围 · ':'行动圆满 · ')+w.name, good:true,
    text:`【奖励】金币 +${goldGain}${got.length?' · 获得 '+got.join('、'):''}${collectedTxt}${clueTxt}\n${rw.first&&rw.got.length?'【世界奖励】'+rw.got.join('、')+' 已入库（可在「角色」面板查看/装备/更换携带）。\n':''}${forced?'（强制撤离——只折损一成，绝大多数收获已稳稳入袋）\n':''}${guoyunTxt}\n黑塔帮接头人满意地点头：“干净利落。下次还找你。”`
  };
}
function opWithdrawFail(forced){
  const w = OP.world;
  const lost = Math.floor(S.gold/4);
  S.gold -= lost;
  S.hp = Math.max(1, S.hp-3);
  updateHUD();
  OP.log.push('撤离途中遭遇世界残响截击——你丢下部分战利品，负伤冲出重围。');
  const lostTxt = OP.collected.length? ' · 你慌乱间丢下了「'+OP.collected.splice(0, Math.max(1, Math.ceil(OP.collected.length*0.5))).join('、')+'」' : '';
  OP.result = {
    title: forced? '仓皇逃出' : '惊险撤离', good:false,
    text:`【损失】金币 -${lost} · 生命 -3${lostTxt}\n${forced? '你几乎是被这个世界扔出来的——没能带走的东西，都化作了残响。':'“东西丢了可以再抢，人没了可就真没了。”接头人难得严肃起来。'}`
  };
}
