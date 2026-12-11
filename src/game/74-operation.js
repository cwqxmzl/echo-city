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
  // OP 可能在异步结算（撤离/遭遇战定时器）期间被「返回」清空；
  // 所有操作函数统一做判空，避免迟到的回调解引用 null。
  if(!OP) return;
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
  if(!OP) return;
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
  if(!OP) return;
  const w = OP.world;
  OP.phase = 'combat';
  OP.log.push(`惊动了「${w.name}」的守卫——它朝你扑了过来！`);
  OP.log.push('（战斗胜利后，可继续探索或随时撤离）');
  renderOperation();
  setTimeout(()=>opCombat(true), 800);
}
function opExploreTrap(){
  if(!OP) return;
  const w = OP.world;
  const tagCalm = OP.tags.includes('词条·警觉');   // 「词条·警觉」同样压低陷阱损失（原实现漏定义，触发 r<50 分支即 ReferenceError）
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
  if(!OP) return;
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
  if(!OP) return;
  OP.phase = 'withdrawing';
  renderOperation();
  const w = OP.world;
  const dc = 42 + Math.min(OP.steps*2, 20);
  const res = runCheck('agi', dc, '撤离 · 离开战区');
  setTimeout(()=>{
    if(!OP) return; // 撤离结算期间 OP 可能已被清空（迟到回调不解引用 null）
    OP.log.push(`【骰】撤离：1d100 = ${res.roll}${res.mod>0?'+'+res.mod:''} = ${res.total} ／ 难度 ${dc} ${res.success?'　判定成功':'　判定失败'}`);
    if(res.success){ opWithdrawSuccess(false); }
    else { opWithdrawFail(false); }
    OP.phase = 'done';
    renderOperation();
  }, 700);
}
function opForceWithdraw(){
  if(!OP) return;
  OP.phase = 'withdrawing';
  renderOperation();
  const w = OP.world;
  const dc = 58 + Math.min(OP.steps, 12);
  const res = runCheck('agi', dc, '强制撤离 · 强行突围');
  setTimeout(()=>{
    if(!OP) return; // 强制撤离结算同样需要判空
    OP.log.push(`【骰】强制撤离：1d100 = ${res.roll}${res.mod>0?'+'+res.mod:''} = ${res.total} ／ 难度 ${dc} ${res.success?'　判定成功':'　判定失败'}`);
    if(res.success){ opWithdrawSuccess(true); }
    else { opWithdrawFail(true); }
    OP.phase = 'done';
    renderOperation();
  }, 700);
}
/* 撤离结算：主动 / 强制 */
function opWithdrawSuccess(forced){
  if(!OP) return;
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
  if(!OP) return;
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
