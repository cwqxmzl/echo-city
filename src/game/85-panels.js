/* ---------- 权重模糊感知 · 主动干预 · 极端连锁预兆（第二十六轮） ---------- */
function moodLevel(){ const m=S._mood||0; return m>=4?3 : m>=2?2 : m<=-4?-3 : m<=-2?-2 : 0; }
function spotDanger(s){
  const lv=moodLevel();
  const base = (s.repeat && ENEMIES[s.repeat]) ? 1 : 0;
  const eff = base + (lv>=2?1 : lv<=-2?-1 : 0);
  return eff>=2?'danger' : eff>=1?'warn' : 'safe';
}
function moodFlavor(){
  const m=S._mood||0;
  if(m>=4) return '破碎的回响残影几乎铺满街角，废弃的武器残骸散了一地，空气里飘着躁动的气息——整条街的回响都醒了。';
  if(m>=2) return '破碎的回响残影在墙根游荡，几处废弃的武器残骸还没人收走。街口隐约传来低沉的嘶吼。';
  if(m<=-4) return '路灯下多了几道徘徊的人形轮廓，几间店铺难得敞着门。空气里几乎听不见回响的杂音，这座城市难得这么安宁。';
  if(m<=-2) return '街角安静得出奇，几道人形轮廓在灯下徘徊，像是想跟你搭话。';
  return '街道以寻常的姿态伸向远方，偶尔有细碎的光点在窗后晃动。';
}
function moodMono(){
  const m=S._mood||0;
  if(m>=4) return '<div class="scene-mono">你按了按胸口。这条街已经绷到极限了——再压一下，怕是要炸开。</div>';
  if(m>=2) return '<div class="scene-mono">总觉得哪里不对。今天的回响，比昨天躁。</div>';
  if(m<=-4) return '<div class="scene-mono">难得这么安静。你几乎想在这条街多待一会儿。</div>';
  if(m<=-2) return '<div class="scene-mono">安静得不太真实。不过……这趟能省点心。</div>';
  return '';
}
function moodPrelude(){
  const m=S._mood||0;
  if(m>=4) return '<div class="prelude danger">⚠ 远处传来阵阵轰鸣，空气开始莫名震颤——有什么东西，正循着躁动聚拢过来。</div>';
  if(m<=-4) return '<div class="prelude story">空气中漂浮着细碎的低语，像很多声音在同时说同一句话——有什么被遗忘的故事，正要浮现。</div>';
  return '';
}
/* ---------- 剧情回溯图鉴 · 回声档案（第二十五轮） ---------- */

const CODEX_ITEMS = {
  lw_key:{ic:'🗝', name:'半把钥匙', line:'林晚', hint:'安抚街角的回响，接过她递来的钥匙',
    desc:'锈迹里缠着一根发绳。它不是在等人开门，是在等一个人回来。'},
  lw_name:{ic:'📛', name:'她的名字', line:'林晚', hint:'在「叫她的名字」判定中唤起既视感',
    desc:'林晚。她不是鬼，只是一个没来得及说完再见的人。'},
  lw_wait:{ic:'🚉', name:'车站的等待', line:'林晚', hint:'安抚时触怒她，窥见执念的裂缝',
    desc:'她等的车，永远不会再进站。可她还是站在那里，数着每一班不存在的车。'},
  lw_give:{ic:'🤝', name:'替她等', line:'林晚', hint:'高周目选择「替她等」，站到她的位置上',
    desc:'你接过了钥匙，也接过了那份没说完的等待。轮回锚点在你手中发烫。'},
  lw_fear:{ic:'🌪', name:'暴走的执念', line:'林晚', hint:'安抚大失败，见证回响暴走',
    desc:'执念被刺痛时，会发出尖叫。她喊的不是痛，是「不要忘记」。'},
  mc_remember:{ic:'🧥', name:'记得轮回者', line:'灰袍', hint:'与灰袍商人建立友谊（好感提升）',
    desc:'他说「又见面了」，像记得你每一世的模样。在这座人人失忆的城里，他记得。'},
  mc_secret:{ic:'💎', name:'神秘水晶', line:'灰袍', hint:'商人处获得回响水晶',
    desc:'水晶里封着一小段旧录音。有人在录音里，喊过你的名字。'},
  cat_city:{ic:'🐱', name:'城主的残识', line:'城', hint:'第三章救下塔顶的老猫',
    desc:'那只猫的瞳孔里，倒映着整座城的过去。它不是宠物——它是某个人留下的眼睛。'},
  ct_broad:{ic:'📡', name:'广播站的怪声', line:'城', hint:'听清街角广播站的编号（随机事件）',
    desc:'「……请转告 47 号档案室：它们要来了。它们，不是它们。」'},
  ct_cycle:{ic:'🌀', name:'循环的痕迹', line:'城', hint:'进行到第二周目及以后',
    desc:'第 N 次醒来，你开始辨认这座城。每一块砖，都像在重复同一个梦。'}
};
const CODEX_LINES = {
  '林晚':['lw_key','lw_name','lw_wait','lw_give','lw_fear'],
  '灰袍':['mc_remember','mc_secret'],
  '城':['cat_city','ct_broad','ct_cycle']
};
function codexAdd(id){
  const it=CODEX_ITEMS[id]; if(!it) return;
  S._codex=S._codex||{};
  if(S._codex[id]) return;
  S._codex[id]={run:S.run||1};
  checkCodexLine(it.line);
  try{ saveSave(); }catch(e){}
  toastBanner('回声档案 · 新碎片', it.ic+'「'+it.name+'」 已收录', '#9fd0ff');
}
function checkCodexLine(line){
  const need=CODEX_LINES[line]||[];
  if(!need.length) return;
  const have=need.filter(k=>S._codex&&S._codex[k]).length;
  if(have===need.length && !(S._codexLineDone||{})[line]){
    S._codexLineDone=S._codexLineDone||{};
    S._codexLineDone[line]=true;
    S.echoes=(S.echoes||0)+1;
    S.fate=(S.fate||0)+1;
    try{ saveSave(); }catch(e){}
    toastBanner('线索串联完成！','「'+line+'」的故事拼上了。回响碎片+1，命运点+1', '#ffd9a0');
  }
}
function codexProgress(){
  const keys=Object.keys(CODEX_ITEMS);
  const got=(S._codex?Object.keys(S._codex):[]).filter(k=>CODEX_ITEMS[k]).length;
  return {total:keys.length, got};
}
function renderCodex(){
  S.nodeId='codex';
  const v=$('view-codex');
  const {total,got}=codexProgress();
  const pct=Math.round(got/total*100);
  let linesHtml='';
  for(const ln of Object.keys(CODEX_LINES)){
    const need=CODEX_LINES[ln];
    const have=need.filter(k=>S._codex&&S._codex[k]).length;
    const done=have===need.length;
    const cards=need.map(k=>{
      const it=CODEX_ITEMS[k];
      const unlocked=!!(S._codex&&S._codex[k]);
      if(!unlocked) return `<span class="codex-card locked">？？？<i>${esc(it.hint)}</i></span>`;
      const rd=S._codex[k];
      return `<span class="codex-card">${it.ic}<b>${esc(it.name)}</b><span class="cd-desc">${esc(it.desc)}</span><span class="cd-run">第${rd.run}周目</span></span>`;
    }).join('<span class="cd-arrow">→</span>');
    linesHtml += `<div class="codex-line ${done?'done':''}"><div class="cl-head">${done?'✔':'◌'} ${esc(ln)} · 线索 ${have}/${need.length}</div><div class="cl-cards">${cards}</div>${done?`<div class="cl-reward">线索串联 · 已领取回响碎片+1 / 命运点+1</div>`:`<div class="cl-hint">解锁提示：${esc(need.filter(k=>!(S._codex&&S._codex[k])).map(k=>CODEX_ITEMS[k].hint).join(' ｜ '))}</div>`}</div>`;
  }
  const journal = (pct>=90) ? `<div class="codex-journal"><b>📔 灰袍商人的日记（收集度 90% 解锁）</b><p>「第四十七次循环，我终于确认了一件事：让这座城一遍遍重来的人，不是别人，是我自己。可我为什么要把所有人都关进来？大概……是因为我舍不得忘记他们。」</p><p style="margin-top:6px;opacity:.75">最后一页的角落，画着一只猫、一把钥匙，和一个小小的车站。</p></div>` : '';
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">回声档案 · Echo Codex</div>
      <div class="scene-title">记忆的拼图</div>
      <div class="scene-tagline">回响 = 执念的残留。你收集的每一块碎片，都是灾变那天某个人的一段记忆。拼回它，就拼回了这座城的真相。</div>
      <div class="codex-bar"><div class="codex-fill" style="width:${pct}%"></div></div>
      <div class="codex-pct">收集度 ${got}/${total}（${pct}%）${pct<90?` · 集齐 90% 解锁隐藏内容`:''}</div>
      ${journal}
      ${linesHtml}
      <div class="choices" id="codex-back"></div>
    </div>`;
  showView('codex');
  $('codex-back').innerHTML = `<div class="choice" id="codex-exit"><span class="c-tag">【返回】</span>回到主菜单</div>`;
  $('codex-exit').onclick=()=>renderTitle();
}
/* ---------- 箱庭动态天气与时间（第二十四轮） ---------- */

const PHASES=[
 {t:'清晨', desc:'雾气未散，万物将醒。状态略好，判定+3。', mod:{check:3}, color:'#b8cfe0'},
 {t:'正午', desc:'光线充足，视野最好。战斗命中+10%，普通事件最多。', mod:{hit:10}, color:'#e0d0a0'},
 {t:'黄昏', desc:'光线变暗，回响开始活跃。战斗难度+5，判定-3，掉落+10%。', mod:{dc:5, check:-3, loot:10}, color:'#d09060'},
 {t:'深夜', desc:'霓虹接管城市，精英回响出没。危险最高，判定-6，稀有掉落翻倍。', mod:{dc:8, check:-6, loot:100}, color:'#5a6a90'}
];
const WEATHERS={
 calm:{t:'平静', desc:'无风无雨，最稳定的一天。', mod:{}, color:'#b0b8c0'},
 rain:{t:'锈雨', desc:'锈红色的雨。回响活跃，判定-5，战斗难度+5。', mod:{check:-5, dc:5, echo:20}, color:'#5b7ea8'},
 fog:{t:'浓雾', desc:'浓雾封锁视野。命中-10%、判定+3，随机事件概率翻倍。', mod:{hit:-10, check:3, evx2:true}, color:'#8a97a8'},
 storm:{t:'电磁风暴', desc:'信号紊乱。判定-5，词条合成成功率+20%。', mod:{check:-5, synth:20}, color:'#8a7fd0'},
 dust:{t:'锈尘', desc:'空气浑浊。黑市商人出没，售卖稀有道具。', mod:{}, color:'#c0a060'},
 echo:{t:'回响潮', desc:'全城回响共鸣。判定-8，大成功/大失败概率翻倍，世界观节点。', mod:{check:-8, crit2:true}, color:'#d060c0'}
};
const WEATHER_EVENTS = {
  rain:{ic:'🌧', name:'雨中回响', kind:'story',
    desc:'锈雨里，街角的排水口站着一个抱着伞的小女孩回响。她没有等任何人，只是固执地撑着伞，不让雨淋湿脚下的一小块地面。',
    action:'走过去，替她把伞扶正', check:{stat:'per',dc:55},
    succ:{text:'她抬起脸，朝你笑了笑，把伞塞进你手里——雨忽然停了。她消散时，你听见一声轻快的“谢谢”。', gold:12, hp:10, echo:2},
    fail:{text:'你伸手去扶伞，她却猛地后退，锈雨把你的手背灼得生疼。', hp:-6}},
  echo:{ic:'🌊', name:'回响共鸣', kind:'story',
    desc:'全城的回响同时发出一声低吟——不是哀嚎，更像合唱。你脚下的地面微微震颤，一座平时从不存在的门，从雾里浮现出来。',
    action:'推开那扇门', check:{stat:'int',dc:60},
    succ:{text:'门后是一座记忆画廊，你看见这座城市最繁华时的样子。墙上挂着一幅幅“未完成的心愿”。你带走了一缕光。', fate:1, echo:3},
    fail:{text:'门后是空的。回响的合唱戛然而止，门无声地消失了，仿佛从未来过。', hp:-4}}
};
function phaseState(){ return PHASES[S._phase||0]; }
function weatherState(){ return WEATHERS[S._weather]||WEATHERS.calm; }
function zoneCheckMod(){ return (phaseState().mod.check||0) + (weatherState().mod.check||0); }
function zoneHitMod(){ return (phaseState().mod.hit||0) + (weatherState().mod.hit||0); }
function zoneLootMult(){
  const ph=phaseState().mod, wx=weatherState().mod;
  let m=1;
  if(ph.loot) m += ph.loot/100;
  if(wx.echo) m += wx.echo/100;
  return Math.max(1, m);
}
function forecastWeather(){
  const cur=S._weather||'calm';
  const t={calm:['fog','rain','dust'], rain:['fog','calm'], fog:['calm','rain'], storm:['calm','dust'], dust:['calm','fog'], echo:['calm','rain']};
  return WEATHERS[(t[cur]||['calm'])[0]].t;
}
function transitWeather(){
  if(rand(100)<30) return;
  const cur=S._weather||'calm';
  const t={calm:['calm','fog','rain','dust'], rain:['fog','calm','echo'], fog:['calm','rain','echo'], storm:['calm','dust','echo'], dust:['calm','fog'], echo:['calm','rain']};
  const arr=t[cur]||['calm'];
  S._weather = arr[rand(arr.length)];
}
function advanceClock(){ S._phase=((S._phase||0)+1)%4; transitWeather(); }
function weatherBarHtml(){
  const ph=phaseState(), wx=weatherState();
  return `<div class="weather-bar" style="border-color:${wx.color}"><span class="zone-dot" style="background:${wx.color}"></span><b>${ph.t} · ${wx.t}</b><span class="weather-fc">下一时段预测：${forecastWeather()}</span><span class="zone-desc">${esc(wx.desc)}</span></div>`;
}
function wxFlavor(id){
  const ph=phaseState().t, wx=weatherState().t;
  if(id==='c1_e1a'){
    if(S._phase===2||S._phase===3) return `<div class="story">${ph}的灯下，她的身影比白天清晰了些——回响只在光线变暗时，才肯显出轮廓。</div>`;
    if(S._phase===0) return `<div class="story">${ph}的雾气里，她几乎要融进墙里，只剩递钥匙的动作依稀可见。</div>`;
  }
  if(id==='c1_intro'){
    if(S._phase===3) return `<div class="story">深夜的霓虹把整条街照成冷蓝，你胸口的烙印比平时更烫。</div>`;
    if(wx==='锈雨') return `<div class="story">锈雨无声地下着，把锈红的天空又染深了一层。</div>`;
  }
  return '';
}
/* ---------- 探索节点事件权重动态化（第二十三轮） ---------- */

function eventKind(ev){ return ev.kind || 'flavor'; }
function moodClamp(m){ return Math.max(-6, Math.min(6, m)); }
function moodState(){
  const m = S._mood||0;
  if(m<=-4) return {txt:'安魂低语', desc:'整条街都很安静，回响几乎听不见呼吸。', color:'#7fb8d8'};
  if(m<=-1) return {txt:'雨势渐缓', desc:'空气里有种难得的安宁，连路灯都柔和了。', color:'#9fd0b0'};
  if(m<=2)  return {txt:'平静如常', desc:'街角的回响，不咸不淡地重复着旧日。', color:'#b0b8c0'};
  if(m<=4)  return {txt:'回响躁动', desc:'你打散的回响越多，这片街区的执念就越躁动。', color:'#e0a060'};
  return {txt:'锈雨将至', desc:'整条街的回响都醒了，它们在暗处盯着你。', color:'#d06050'};
}
function zoneHint(){ return moodState().desc; }
function eventWeight(ev){
  let w = (ev.w!=null? ev.w : 10);
  const m = S._mood||0, a = S._acts||{}, lg = S._legacyMood||0;
  const k = eventKind(ev);
  if(k==='fight') w *= 1 + 0.25*m;
  if(k==='trap')  w *= 1 + 0.2*Math.max(0,m);
  if(k==='story') w *= 1 - 0.18*m;
  if(k==='loot')  w *= 1 + 0.12*(a.loot||0) + (m>0? 0.1*m : 0);
  if(k==='story' && (a.comfort||0)>=2) w *= 1.3;
  if(k==='fight' && (a.smite||0)>=2)   w *= 1.3;
  if(k==='loot'  && (a.loot||0)>=2)    w *= 1.3;
  if(k==='fight' && lg>0) w *= 1 + 0.05*lg;
  if(k==='story' && lg<0) w *= 1 - 0.05*lg;
  return Math.max(1, Math.round(w));
}
function pickWeightedEvent(pool){
  return weightedPick(pool.map(e=>[e, eventWeight(e)]));
}
function recordAct(kind, ok){
  const a = S._acts = S._acts||{comfort:0,smite:0,loot:0};
  const k = kind||'flavor';
  if(k==='story'){ a.comfort++; if(ok) S._mood = moodClamp((S._mood||0)-1); }
  else if(k==='fight'||k==='trap'){ a.smite++; S._mood = moodClamp((S._mood||0)+1); }
  else if(k==='loot'){ a.loot++; }
  if(!ok && k!=='flavor') S._mood = moodClamp((S._mood||0)+1);
}
function zoneStateHtml(){
  const z = moodState();
  return `<div class="zone-bar" style="border-color:${z.color}"><span class="zone-dot" style="background:${z.color}"></span><b>街区状态 · ${z.txt}</b><span class="zone-desc">${esc(z.desc)}</span></div>`;
}
function renderSpecialEncounter(l){
  const m = S._mood||0;
  const v=$('view-scene');
  if(m>=5){
    v.innerHTML = `<div class="panel">
      <div class="scene-chap">随机际遇 · 回响围剿 · 第 ${S.run} 周目</div>
      <div class="scene-title">⚔️ 回响围剿</div>
      <div class="scene-tagline">你打散的回响太多，整片街区的执念聚成了怒潮——它们不让你走。</div>
      <div class="story">街角的雾气骤然凝实，无数半透明的身影从锈红里浮出来，将你团团围住。它们空洞的眼窝里，映着同一个倒影：你。</div>
      <div class="story">领头的「归档者·K」数据流滚动：\n“乱码清除协议 · 启动。\n作为补偿——本次战利，翻倍。”它甚至礼貌地补了一句。</div>
      <div class="choices">
        <div class="choice" id="sp-fight"><span class="c-tag">【迎战】</span>迎战围剿（战利翻倍）</div>
        <div class="choice" id="sp-run"><span class="c-tag">【遁走】</span>撕一张数据帘幕遁走（放弃战利，街区冷却）</div>
      </div></div>`;
    showView('scene');
    $('view').scrollTop=0; window.scrollTo({top:0});
    $('sp-fight').onclick=()=>{
      const e=ENEMIES.keeper;
      S.gold += e.gold; gainXp(e.xp);
      toastBanner('战利翻倍','已预支【归档者·K】双倍战利的一部分','#ffd27a');
      S._locReturn = l.id;
      S._mood = moodClamp(m-4);
      startCombat('keeper','__loc__','death',{opMode:false});
    };
    $('sp-run').onclick=()=>{ S._mood = moodClamp(m-2); toastBanner('遁走','你避开了围剿，街区的躁动稍稍平息','#9fd0b0'); renderLocation(locById(l.id)); };
    return;
  }
  v.innerHTML = `<div class="panel">
    <div class="scene-chap">随机际遇 · 记忆洪流 · 第 ${S.run} 周目</div>
    <div class="scene-title">🌊 记忆洪流</div>
    <div class="scene-tagline">你倾听的回响太多，她们的记忆汇成了洪流——这一次，轮到它们向你倾泻。</div>
    <div class="story">你放轻脚步，整条街的回响竟然都安静下来，朝你“望”过来。</div>
    <div class="story">然后，记忆涌来了。无数声音重叠成潮水：\n“替我……告诉老马，我那天不是想跑……”\n“我把女儿的伞藏在了钟楼第三格……”\n“我们不是怪物，我们只是……还没说完。”</div>
    <div class="story">潮水退去，你胸口发烫。你记住了这座城市的一部分——那些被埋葬的、普通人的愿望。</div>
    <div class="choices">
      <div class="choice" id="sp-cont"><span class="c-tag">【收下】</span>收下这段记忆（回响碎片 +3）</div>
    </div></div>`;
  showView('scene');
  $('view').scrollTop=0; window.scrollTo({top:0});
  $('sp-cont').onclick=()=>{
    S.echoes += 3; S._memoryVisions = (S._memoryVisions||0)+1; S._mood = moodClamp(m+4);
    toastBanner('记忆洪流','你记下了这座城市被埋葬的心愿，回响碎片 +3','#7fb8d8');
    renderLocation(locById(l.id));
  };
}
function renderRandomEvent(l){
  const _mood = S._mood||0;
  if(_mood>=5 || _mood<=-5){ renderSpecialEncounter(l); return; }
  const _wx = weatherState();
  let _pool = (EVENTS[l.id] || EVENTS.street).slice();
  if(_wx.mod.evx2) _pool = _pool.concat(_pool);
  if(S._weather==='rain') _pool.push(WEATHER_EVENTS.rain);
  if(S._weather==='echo') _pool.push(WEATHER_EVENTS.echo);
  const ev = pickWeightedEvent(_pool);

  const v=$('view-scene');
  v.innerHTML = `<div class="panel">
    <div class="scene-chap">随机际遇 · ${esc(l.name)} · 第 ${S.run} 周目</div>
    <div class="scene-title">${ev.ic} ${esc(ev.name)}</div>
    ${weatherBarHtml()}
    ${zoneStateHtml()}
    <div class="dice-log" id="dice-log"></div>
    <div class="story">${esc(ev.desc)}</div>
    <div class="choices">
      <div class="choice" id="ev-go"><span class="c-tag">【${ev.check? '判定' : '行动'}】</span>${esc(ev.action||'上前试一试')}${ev.check? `<span class="c-desc">难度 ${ev.check.dc} · ${ev.check.stat==='str'?'力量':ev.check.stat==='agi'?'敏捷':ev.check.stat==='int'?'智力':ev.check.stat==='cha'?'魅力':ev.check.stat==='con'?'体质':'感知'}</span>`:''}</div>
      <div class="choice" id="ev-wx"><span class="c-tag">【天象】</span>仰望天象，扰动天气（-1 命运点 · 随机重演天象）</div>
      <div class="choice" id="ev-soothe"><span class="c-tag">【倾听】</span>静心听一听这座城的低语（-1 回响碎片 · 安抚街区）</div>
      <div class="choice" id="ev-provoke"><span class="c-tag">【挑衅】</span>向黑暗放一句狠话（-1 命运点 · 激怒街区）</div>
      <div class="choice" id="ev-leave">绕开走人，不管闲事</div>
    </div></div>`;
  showView('scene');
  $('view').scrollTop=0; window.scrollTo({top:0});
  $('ev-leave').onclick=()=>{ recordAct('flavor', true); renderLocation(locById(l.id)); };
  $('ev-go').onclick=()=>{
    if(!ev.check){ applyEventReward(ev, true); recordAct(eventKind(ev), true); showEventResult(ev, ev.succ, l); return; }
    const res = runCheck(ev.check.stat, ev.check.dc, '际遇判定');
    diceLog(res);
    const success = res.success;
    applyEventReward(ev, success);
    recordAct(eventKind(ev), success);
    showEventResult(ev, success? ev.succ : ev.fail, l);
  };
  const _so=$('ev-soothe'); if(_so) _so.onclick=()=>{ if((S.echoes||0)<1){ toastBanner('回响碎片不足','静心倾听需要 1 枚回响碎片','#ff9c8c'); return; } S.echoes-=1; S._mood=moodClamp((S._mood||0)-2); toastBanner('安魂低语','你静心倾听了街区的低语，躁动平息了些','#7fb8d8'); renderLocation(locById(l.id)); };
  const _pr=$('ev-provoke'); if(_pr) _pr.onclick=()=>{ if((S.fate||0)<1){ toastBanner('命运点不足','向黑暗挑衅需要 1 点命运','#ff9c8c'); return; } S.fate-=1; S._mood=moodClamp((S._mood||0)+2); toastBanner('锈雨将至','你向黑暗掷了句狠话，回响躁动起来','#d06050'); renderLocation(locById(l.id)); };
}
function showEventResult(ev, r, l){
  const v=$('view-scene');
  const panel = v.querySelector('.panel');
  const bar = document.createElement('div');
  bar.className='notice'; bar.style.marginTop='14px';
  bar.textContent = r.text;
  panel.appendChild(bar);
  const back = document.createElement('div');
  back.className='choice'; back.style.marginTop='10px'; back.id='ev-done';
  back.innerHTML = `<span class="c-tag">【返回】</span>回到「${esc(l.name)}」`;
  back.onclick=()=>{ renderLocation(locById(l.id)); };
  panel.appendChild(back);
}
function openLoot(l, s){
  const key = s.key || 'loot';
  if(!S._locDone) S._locDone={};
  if(!S._locDone[l.id]) S._locDone[l.id]=[];
  S._locDone[l.id].push(key);
  const roll = rand(100);
  const got=[];
  if(roll<35){ S.items.push('potion'); got.push('回响药剂'); }
  else if(roll<55){ S.items.push('mpotion'); got.push('灵气药剂'); }
  else if(roll<80){ S.gold += 15+rand(16); got.push('金币 ×'+(15+rand(16))); }
  else { const p=['coin','memcard','coin'][rand(3)]; S.items.push(p); got.push({coin:'命运币',memcard:'记忆卡'}[p]); }
  updateHUD();
  const v=$('view-scene');
  v.innerHTML = `<div class="panel">
    <div class="scene-chap">箱庭 · ${esc(l.name)}</div>
    <div class="scene-title">🎁 补给箱</div>
    <div class="story">你撬开了这只补给箱——\n\n【获得】${got.join('、')}\n\n（箱底刻着一行小字：“已经没有更多好东西了。别贪心，去别处看看吧。”）</div>
    <div class="choices"><div class="choice" id="loot-back"><span class="c-tag">【返回】</span>回到「${esc(l.name)}」</div></div></div>`;
  showView('scene');
  $('loot-back').onclick=()=>{ renderLocation(locById(l.id)); };
}


function renderChar(){
  S._returnNode = S.nodeId;
  S.nodeId='char';
  updateHUD();
  const v=$('view-char');
  const eb = equipBonus();
  const c = S.cls? classById(S.cls):null;
  const stats = ['str','agi','int','cha','con','per'];
  const statNames = {str:'力量',agi:'敏捷',int:'智力',cha:'魅力',con:'体质',per:'感知'};
  let html = `<div class="panel">
    <div class="scene-chap">角色 · 第 ${S.run} 周目</div>
    <div class="scene-title">${esc(c? c.name : '未定')} · Lv.${S.level}${S.title? ` <span class="ach-title" title="成就称号">【${esc(S.title)}】</span>`:''}</div>
    <div class="scene-tagline">${esc(c? c.role : '')} ｜ 经验 ${S.xp}/${xpNeed(S.level)} ｜ 已完成世界 ${S.worldsCleared.length}/${WORLDS.length}</div>
    <div class="char-tabs" id="char-tabs">
      <div class="ctab active" data-sec="stats">属性</div>
      <div class="ctab" data-sec="equip">装备</div>
      <div class="ctab" data-sec="party">队伍</div>
      <div class="ctab" data-sec="skills">技能</div>
      <div class="ctab" data-sec="inv">背包</div>
      <div class="ctab" data-sec="tags">词条</div>
      <div class="ctab" data-sec="ach">成就</div>
    </div>
    <div class="char-top" id="char-sec-stats">
      <div class="char-block"><div class="cb-k">生命</div><div class="cb-v">${S.hp}/${S.maxHp}</div></div>
      <div class="char-block"><div class="cb-k">法力</div><div class="cb-v">${S.mp}/${S.maxMp}</div></div>
      <div class="char-block"><div class="cb-k">金币</div><div class="cb-v">◎ ${S.gold}</div></div>
      <div class="char-block"><div class="cb-k">命运点</div><div class="cb-v">◆ ${S.fate}</div></div>
      <div class="char-block" style="grid-column:1/-1"><div class="cb-k">词条流派</div><div class="cb-v" style="font-size:12px">${tagSetActive().map(s=>TAG_SETS[s].n+'（'+TAG_SETS[s].desc+'）').join(' ｜ ')||'未激活'}</div></div>
      <div class="char-block" style="grid-column:1/-1"><div class="cb-k">装备套装</div><div class="cb-v" style="font-size:12px">${setBonus().map(s=>ARMOR_SETS[s].n+'（'+ARMOR_SETS[s].perk+'）').join(' ｜ ')||'未凑齐（同世界 2 件）'}</div></div>
    </div>
    <div class="char-block" style="margin-top:10px">
      <div class="cb-k">经验值（升级全属性+1，可习得新技能）</div>
      <div class="xp-bar"><div class="xp-fill" style="width:${Math.min(100,S.xp/xpNeed(S.level)*100)}%"></div></div>
    </div>
    ${S.voice? (function(){const _v=voiceById(S.voice);return `<div class="voice-card"><div style="font-size:12px;color:var(--cyan);letter-spacing:.15em">内心声音 · ${esc(_v.name)}</div><div class="story" style="margin:6px 0 0">${esc(_v.line)}</div><div style="font-size:12px;color:#889;margin-top:4px">${esc(_v.desc)} ｜ 剧情判定与倾向会得到它的助力</div></div>`;})():''}
    <div class="stat-grid">
      ${stats.map(k=>`<div class="stat-cell">${statNames[k]}${eb[k]? ` <span style="color:var(--gold)">+${eb[k]}</span>`:''}<b>${statValue(k)}</b></div>`).join('')}
    </div>`;
  html += `<div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px" id="char-sec-equip">装备</div>
    <div class="equip-grid">
      ${['weapon','armor','trinket'].map(slot=>{
        const it = S.equip[slot]? itemById(S.equip[slot]):null;
        const slotName = {weapon:'武器',armor:'防具',trinket:'饰品'}[slot];
        return `<div class="equip-cell">${slotName}<b>${it? esc(it.name):'空'}</b>${it? `<div class="btn btn-small" data-uneq="${slot}">卸下</div>`:''}</div>`;
      }).join('')}
    </div>`;
  html += `<div class="mate-sec" id="char-sec-party">
    <div class="ms-title">队伍 · 上阵 ${S.party.length}/3（点击队友切换上阵 / 后备）</div>
    <div class="mate-grid">`;
  TEAMMATES.forEach(m=>{
    const rec = S.roster.includes(m.id);
    const on = S.party.includes(m.id);
    if(rec){
      html += `<div class="mate-card${on?' m-on':''}">
        <div class="m-name">${esc(m.name)}</div>
        <div class="m-title">${esc(m.title)}</div>
        <div class="m-desc">${esc(m.desc)}</div>
        <div class="m-pass">被动：${esc(m.pass)}</div>
        <div class="btn btn-small m-btn ${on?'on':''}" data-mate="${m.id}">${on?'⚔ 上阵中 · 点击转后备':'后备 · 点击上阵'}</div>
      </div>`;
    } else {
      html += `<div class="mate-card m-lock">
        <div class="m-name">？？？</div>
        <div class="m-title">未结识</div>
        <div class="m-where">${esc(m.where)}</div>
      </div>`;
    }
  });
  html += `</div></div>`;
  html += `<div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px" id="char-sec-skills">技能库 · 携带 ${S.skills.length}/3（点击切换携带）</div>
    <div class="skill-edit">`;
  if(!S.skillPool.length) html += `<div class="notice">尚未习得任何技能。选择职业后获得初始技能，升级或完成世界可习得新技能。</div>`;
  S.skillPool.forEach(sid=>{
    const sk = skillById(sid); if(!sk) return;
    const eq = S.skills.includes(sid);
    html += `<div class="skill-card ${eq?'equipped':''}" data-skill="${sid}">
      <span class="sk-name">${esc(sk.name)}</span><span class="sk-mp">◆ ${sk.mp}</span>
      <span class="sk-desc">${esc(sk.desc)}</span></div>`;
  });
  html += `</div>`;
  html += `<div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px" id="char-sec-inv">背包</div>`;
  const groups = [['consumable','消耗品'],['weapon','武器'],['armor','防具'],['trinket','饰品'],['key','任务道具']];
  let hasItem=false;
  groups.forEach(([type,tname])=>{
    const items = S.items.filter(id=>{ const it=itemById(id); return it && it.type===type; });
    if(!items.length) return;
    hasItem=true;
    html += `<div class="inv-group"><div class="ig-title">${tname}</div>`;
    const seen=[];
    items.forEach(id=>{
      if(seen.includes(id)) return;
      seen.push(id);
      const it=itemById(id);
      const num = countItem(id);
      let btn='';
      if(it.type==='consumable') btn = `<div class="btn btn-small" data-use="${id}">使用</div>`;
      else if(it.type==='weapon'||it.type==='armor'||it.type==='trinket'){
        const eq = S.equip[it.type]===id;
        btn = eq? '<span class="ii-num" style="color:var(--cyan)">已装备</span>' : `<div class="btn btn-small" data-equip="${id}">装备</div>`;
      }
      html += `<div class="inv-item"><div class="ii-main"><div class="ii-name">${esc(it.name)}</div><div class="ii-desc">${esc(it.desc)}</div></div><span class="ii-num">×${num}</span>${btn}</div>`;
    });
    html += `</div>`;
  });
  if(!hasItem) html += `<div class="notice">背包空空如也——去箱庭探索世界或打赢战斗，带点好东西回来。</div>`;
  html += `<div class="choices"><div class="choice" id="char-close"><span class="c-tag">【返回】</span>返回游戏</div></div></div>`;
  v.innerHTML = html;
  showView('char');
  v.querySelectorAll('[data-use]').forEach(b=>{
    b.onclick=()=>{ useItem(b.dataset.use); renderChar(); };
  });
  v.querySelectorAll('[data-equip]').forEach(b=>{
    b.onclick=()=>{ equipSlot(b.dataset.equip); renderChar(); };
  });
  v.querySelectorAll('[data-uneq]').forEach(b=>{
    b.onclick=()=>{ unequipSlot(b.dataset.uneq); renderChar(); };
  });
  v.querySelectorAll('[data-mate]').forEach(b=>{
    b.onclick=()=>{ toggleParty(b.dataset.mate); renderChar(); };
  });
  v.querySelectorAll('[data-skill]').forEach(b=>{
    b.onclick=()=>{
      const sid=b.dataset.skill;
      const i=S.skills.indexOf(sid);
      if(i>=0) S.skills.splice(i,1);
      else if(S.skills.length<3) S.skills.push(sid);
      else S.skills[0]=sid;
      renderChar();
    };
  });
  v.querySelectorAll('.ctab').forEach(t=>{
    t.onclick=()=>{
      const sec=t.dataset.sec;
      if(sec==='tags'){ renderTagWorkshop(); return; }
      if(sec==='ach'){ renderAchievements(); return; }
      const el=document.getElementById('char-sec-'+sec);
      v.querySelectorAll('.ctab').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      if(el){ try{ el.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){ try{ el.scrollIntoView(); }catch(e2){} } }
    };
  });
  $('char-close').onclick=()=>{ closeChar(); };
}
function closeChar(){
  // 战斗胜利 900ms 过渡期内打开了角色/图鉴等面板：关闭时补跳待达的胜利剧情节点，
  // 否则 winNode 会被这层浮层永久跳过（主线剧情中断）。跳转前清空 pending，保证只跳一次。
  if(S._pendingWinNode){ const wn=S._pendingWinNode; S._pendingWinNode=null; gotoNode(wn); return; }
  const back = S._returnNode||'map';
  if(back==='combat' && CB) renderCombat();
  else if(back==='operation' && OP) renderOperation();
  else if(back==='worlds') renderWorlds();
  else if(back==='class') renderClassSelect();
  else if(back==='map'||back==='hub') renderHub();
  else if(back==='loc') { const l=locById(S._location); if(l) renderLocation(l); else renderMap(); }
  else if(NODES[back]) gotoNode(back);
  else renderHub();
}
