/* ---------- 箱庭地图 / 区域探索 ---------- */
function spotDone(l, s){
  if(!s.once || !s.key) return false;
  return !!(S._locDone && S._locDone[l.id] && S._locDone[l.id].includes(s.key));
}
/* ===== 第三十三轮：高周目专属事件池（事件池分层：普通/稀有/专属，高周目解锁新事件） ===== */
const MEMORY_EVENTS = [
  {loc:'street', id:'mem_rift', ic:'🌀', minRun:2, name:'轮回裂隙 · 记忆残响', desc:'上周目的你留了一段话，想跟你聊聊', node:'c1_mem1'},
  {loc:'street', id:'mem_old', ic:'📜', minRun:4, name:'灰袍的旧账', desc:'商人递来一张泛黄欠条——写着你（上周目）的名字', node:'c1_mem2'},
  {loc:'street', id:'mem_void', ic:'🌌', minRun:6, name:'湮灭之痕', desc:'街尾裂开一道黑缝，里面有什么东西在等', node:'c1_mem3'},
];
function highRunSpots(l){
  const pool = MEMORY_EVENTS.filter(e=>e.loc===l.id && (S.run||1)>=e.minRun);
  if(!pool.length) return [];
  const want = pool.length>=3 ? 2 : pool.length;
  const cp = pool.slice(), out = [];
  while(out.length<want && cp.length){
    const r = (typeof rand==='function' ? rand(cp.length) : 0) % cp.length;
    out.push(cp.splice(r,1)[0]);
  }
  return out;
}
/* —— 轮回裂隙 · 记忆残响（第 2 周目解锁）—— */
N({id:'c1_mem1',chap:'旧日街区 · 轮回记忆',title:'轮回裂隙',tagline:'记忆 · 上周目的留言',
text:'街角的数据流裂开一道不规则的缝，像一台卡带的旧电视。\n\n裂缝里走出一个和你一模一样的轮廓——{deaths} 次死亡、{rerolls} 次重掷，换来的「上周目的你」。\n\n“第 {run} 次了。”他/她开口，声音带着电流杂音，“我每次在这里等你，都像在跟镜子吵架。谢天谢地，这次你顶着【{title}】的名号来了，不像上周目那个无名之辈。”\n\n“既然来了，交点学费。”\n\n他/她摊开手，掌心里躺着一枚发光的记忆碎片。',
choices:[
  {text:'接过碎片，和上周目的自己共鸣',tag:'共鸣',desc:'同频共振，记忆融合（难度 · 轻而易举）',kind:'check',stat:'per',dc:30,
   succ:'c1_mem1_win',fail:'c1_mem1_mid',succCrit:'c1_mem1_win',failFumb:'c1_mem1_mid',
   succText:'（1d100+感知 判定成功）碎片融入掌心，上周目的记忆如潮水涌来——你知道了这座城的另一个秘密角落，以及一笔“上周目存下的外快”。'},
  {text:'“打个折，直接打钱。”',tag:'嘴贫',desc:'高周目主角的自觉：跟自己也砍价',kind:'effect',apply:(s)=>{ s.echoes+=3; s.fate+=1; s.gold+=50; },goto:'c1_mem1_reward'}
]});
N({id:'c1_mem1_win',chap:'旧日街区 · 轮回记忆',title:'记忆共鸣',tagline:'事件 · 收获',
text:'共鸣成功的瞬间，你和上周目的自己短暂重合。\n\n他/她拍了拍你的肩：“干得漂亮。这点小钱，当是上周目给你的零花钱——别拿去乱花，这城市，物价黑着呢。”\n\n身影散去前，最后一句飘进你耳朵：“下次见。或者，别让我等到第 {run} 次。”',
choices:[
  {text:'收下记忆馈赠',tag:'奖励',kind:'effect',apply:(s)=>{ s.echoes+=3; s.gold+=50; grantTag('insight'); },goto:'__stay__'}
]});
N({id:'c1_mem1_mid',chap:'旧日街区 · 轮回记忆',title:'记忆不稳',tagline:'事件 · 小波折',
text:'碎片没能完全融合，上周目的你撇了撇嘴：“行吧，勉强算你共鸣了。拿这点辛苦费，别嫌少——你上周目也没多靠谱。”\n\n他/她把一枚小碎片丢给你，转身没入裂缝。',
choices:[
  {text:'收下碎片',tag:'奖励',kind:'effect',apply:(s)=>{ s.echoes+=2; s.gold+=25; },goto:'__stay__'}
]});
N({id:'c1_mem1_reward',chap:'旧日街区 · 轮回记忆',title:'爽快交易',tagline:'事件 · 收获',
text:'上周目的你愣了半秒，随即大笑：“对味了！这才是干了 {run} 局的熟练工。”\n\n他/她甩给你一枚记忆币：“拿好，下周目还来找我——你值得更贵的学费。”',
choices:[
  {text:'收下记忆币',tag:'奖励',kind:'effect',apply:(s)=>{ s.echoes+=3; s.fate+=1; s.gold+=50; },goto:'__stay__'}
]});
/* —— 灰袍的旧账（第 4 周目解锁）—— */
N({id:'c1_mem2',chap:'旧日街区 · 轮回记忆',title:'灰袍的旧账',tagline:'事件 · 老熟人',
text:'灰袍商人难得主动拦下你，从怀里摸出一张泛黄的纸条。\n\n“你（上周目）欠我三杯咖啡，外加一条命。”他抖了抖纸条，“不过……看在你连【{title}】这种名号都混出来的份上，这账，我记下了，但不收。”\n\n他把纸条叠好放回怀里，又补了一句：“下周目记得带咖啡来。要现磨的。”',
choices:[
  {text:'“下周目一定带，外加两块糖。”',tag:'约定',desc:'商人很吃这一套',kind:'effect',apply:(s)=>{ s.favor.gray=(s.favor.gray||0)+15; s.echoes+=4; grantTag('harvest'); },goto:'c1_mem2_done'},
  {text:'“先赊着，我这周目挺穷。”',tag:'讨价还价',desc:'商人眯起眼睛（难度 · 有点棘手）',kind:'check',stat:'cha',dc:48,
   succ:'c1_mem2_done',fail:'c1_mem2_debt',succCrit:'c1_mem2_done',failFumb:'c1_mem2_debt',
   succText:'（1d100+魅力 判定成功）灰袍商人盯着你看了三秒，忽然笑出声：“行，你是头一个敢跟我赊账的轮回者。记上了——利息是下周目带两杯。”'}
]});
N({id:'c1_mem2_done',chap:'旧日街区 · 轮回记忆',title:'旧账两清',tagline:'事件 · 收获',
text:'灰袍商人点了点头，从摊子底下摸出一袋东西丢给你：“收着。算是我替上周目的你，把欠你的补齐了。”\n\n他压低声音：“这座城市亏待过很多人。但你不一样——你是唯一一个，愿意一遍遍回来的。”',
choices:[
  {text:'收下谢礼',tag:'奖励',kind:'effect',apply:(s)=>{ s.echoes+=3; s.fate+=1; },goto:'__stay__'}
]});
N({id:'c1_mem2_debt',chap:'旧日街区 · 轮回记忆',title:'旧账未清',tagline:'事件 · 记下了',
text:'灰袍商人没接话，只是慢悠悠地把欠条收回去：“行，记下了。下周目带两杯现磨的，不然……我让这整条街的回响都知道，你是个欠咖啡钱的轮回者。”\n\n他嘴上这么说，临走还是丢了点零钱给你。',
choices:[
  {text:'收下零钱',tag:'奖励',kind:'effect',apply:(s)=>{ s.gold+=30; s.echoes+=2; },goto:'__stay__'}
]});
/* —— 湮灭之痕（第 6 周目解锁）—— */
N({id:'c1_mem3',chap:'旧日街区 · 轮回记忆',title:'湮灭之痕',tagline:'事件 · 高周目试炼',
text:'街尾的地面裂开一道漆黑的缝，缝隙里没有光，只有细碎的低语——像是整座城市在倒带。\n\n一只苍白的手从缝里伸出，掌心朝上。\n\n它不说话，但你知道它想要什么：一段被遗忘的记忆，换一段被记住的结局。\n\n高周目专属试炼，成了，收获极大；输了，代价也不轻。',
choices:[
  {text:'握住那只手，直面湮灭',tag:'直面',desc:'高周目专属试炼（难度 · 九死一生）',kind:'check',stat:'con',dc:80,
   succ:'c1_mem3_win',fail:'c1_mem3_lose',succCrit:'c1_mem3_win',failFumb:'c1_mem3_lose',
   succText:'（1d100+体质 判定成功）你握住那只手，汹涌的记忆灌入脑海——但你稳住了。裂缝深处传来一声叹息，像是对你的认可。\n\n那只手松开，掌心留下一枚漆黑发亮的碎片。'},
  {text:'转身就走',tag:'理智',desc:'不是所有缝隙都值得跳',kind:'effect',apply:(s)=>{ s.echoes+=2; },goto:'c1_mem3_out'}
]});
N({id:'c1_mem3_win',chap:'旧日街区 · 轮回记忆',title:'直面湮灭',tagline:'事件 · 大收获',
text:'漆黑碎片贴进你胸口，一缕凉意散开，随即被滚烫的执念取代。\n\n你听见裂缝里的低语渐渐远去，最后只剩一句：“你记住了我。那我也，记住你。”\n\n这一趟，值了。',
choices:[
  {text:'收下湮灭的馈赠',tag:'重赏',kind:'effect',apply:(s)=>{ s.echoes+=8; s.fate+=2; s.gold+=100; grantTag('wraith'); },goto:'__stay__'}
]});
N({id:'c1_mem3_lose',chap:'旧日街区 · 轮回记忆',title:'湮灭反噬',tagline:'事件 · 代价',
text:'你没能稳住，一股巨力把你掀翻在地，胸口钝痛——但它到底留了手，只取走你一小段记忆，没有吞噬你。\n\n裂缝缓缓合拢，像是失望，又像是等待下一次。',
choices:[
  {text:'爬起来，记住这次教训',tag:'代价',kind:'effect',apply:(s)=>{ s.hp=Math.max(1,Math.floor(s.hp*0.7)); s.echoes+=1; },goto:'__stay__'}
]});
N({id:'c1_mem3_out',chap:'旧日街区 · 轮回记忆',title:'理智的代价',tagline:'事件 · 绕行',
text:'你转身离开，裂缝在你身后无声合拢。\n\n低语停了。城市重新安静下来——像什么都没发生过。\n\n但你心里清楚，那条缝，下周目还会在。',
choices:[
  {text:'离开',tag:'继续',kind:'effect',apply:(s)=>{ s.echoes+=2; },goto:'__stay__'}
]});
function spotLocked(l, s){
  if(s.need==='old_key' && !S.flag.old_key) return true;
  return false;
}
/* ---------- 万界冒险枢纽（主界面：回响之城主线 + 万界冒险 + 模拟器） ---------- */
function renderHub(){
  S._pendingWinNode = null;   // 回枢纽＝离开战斗流程：迟到/被面板暂存的胜利跳转作废
  S._returnNode = S.nodeId && S.nodeId!=='hub' ? S.nodeId : null;
  S.nodeId='hub';
  autoSave();
  updateHUD();
  const v=$('view-map');
  const done = S.worldsCleared.length;
  showGuide('hub');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">万界冒险 · 第 ${S.run} 周目</div>
      <div class="scene-title">万界冒险 · 枢纽</div>
      <div class="scene-tagline">「回响之城」是你醒来的起点，而门后的世界，正等着你去征服。想打主线、想闯异界、想刷资源——随你。</div>
      <div class="hub-grid">
        <div class="hub-card" id="hub-main"><div class="hc-icon">🏙</div><div class="hc-name">回响之城 · 主线世界</div><div class="hc-desc">旧日街区 → 中枢塔 → 回响深渊，三章主线通向 4 个结局。你最初醒来的地方，也是真相所在。</div><div class="hc-meta">真相碎片 ${S.shards}/3</div></div>
        <div class="hub-card" id="hub-worlds"><div class="hc-icon">🌏</div><div class="hc-name">万界冒险</div><div class="hc-desc">20 个小说 / 游戏世界，每个世界都有专属剧情与特色玩法。进入前挑 1-3 个外挂（金手指），去征服它们。</div><div class="hc-meta">已征服 ${done}/20 个世界</div></div>
        <div class="hub-card" id="hub-sim"><div class="hc-icon">🎮</div><div class="hc-name">世界模拟器</div><div class="hc-desc">搜打撤训练场：不演剧情、不选外挂，进去就搜、搜完就撤。练手、刷金币、刷特色产物的好去处。</div><div class="hc-meta">反复进入 · 刷资源</div></div>
        <div class="hub-card" id="hub-char"><div class="hc-icon">👤</div><div class="hc-name">角色 / 背包 / 队伍 / 技能</div><div class="hc-desc">装备、药剂、技能携带、队友上阵切换，都在这里。</div><div class="hc-meta">Lv.${S.level} · ${esc(S.cls? classById(S.cls).name : '未入世')}</div></div>
        <div class="hub-card" id="hub-mark"><div class="hc-icon">🔮</div><div class="hc-name">碎片烙印 · 永久强化</div><div class="hc-desc">把回响碎片刻进灵魂：每 20 枚换随机全属性 +1，永久保留、轮回不灭。已轮回 ${S.totalRuns||0} 次 · ${milestoneText()}</div><div class="hc-meta">碎片 ${S.echoes} · 烙印 +${markLevel()}</div></div>
        <div class="hub-card" id="hub-save"><div class="hc-icon">💾</div><div class="hc-name">存档 / 读档</div><div class="hc-desc">1 个自动存档 + 3 个手动槽位，冒险随时可存。</div><div class="hc-meta">随时保存进度</div></div>
        <div class="hub-card" id="hub-tagws"><div class="hc-icon">🔖</div><div class="hc-name">词条工作台</div><div class="hc-desc">红色神器：词条背包（死亡不掉落）/ 词条合成 / 词条分解 / 插槽解除。把搜刮到的词条，铸成你的力量。</div><div class="hc-meta">词条 ${(S.tagBag||[]).length} 个 · 生效 ${(S.equippedTags||[]).length} 个</div></div>
        <div class="hub-card" id="hub-custom"><div class="hc-icon">✍</div><div class="hc-name">自定义剧本</div><div class="hc-desc">用简单 JSON 写一段你自己的多分支剧情，导入即玩。</div><div class="hc-meta">人人都能当编剧</div></div>
        <div class="hub-card" id="hub-ai"><div class="hc-icon">🧠</div><div class="hc-name">AI 剧情模式</div><div class="hc-desc">自由输入行动 / 说 / 剧情 / 看，叙事实时回应——你偷过的东西会被记住，你救下的人会回来报恩。可选接真实 AI，无限剧情。</div><div class="hc-meta">本地引擎开箱即玩 · '${(S.aiCleared||[]).length}/21 场景已探索'</div></div>
        <div class="hub-card" id="hub-ach"><div class="hc-icon">🏆</div><div class="hc-name">万界图鉴 · 成就</div><div class="hc-desc">战斗、探索、骰运、轮回——每一步都算数。达成成就领取回响碎片与命运点。</div><div class="hc-meta">已解锁 ${(S.achievements||[]).length}/${ACHIEVEMENTS.length}</div></div>
        <div class="hub-card" id="hub-skillforge"><div class="hc-icon">🔧</div><div class="hc-name">技能工坊 · 自定义</div><div class="hc-desc">铸一枚只属于你的技能：效果模板 + 属性倾向 + 威力档位，与原生技能同规则同战斗。</div><div class="hc-meta">已铸 ${Object.keys(S.customSkills||{}).length} 个</div></div>
      </div>
      <div class="notice" style="margin-top:16px">提示：主线（回响之城）与万界冒险互不冲突——想打主线打主线，想闯异界闯异界，自由得很。</div>
    </div>`;
  showView('map');
  $('hub-main').onclick=()=>renderMap();
  $('hub-worlds').onclick=()=>renderWorlds();
  $('hub-sim').onclick=()=>renderSimulator();
  $('hub-char').onclick=()=>renderChar();
  $('hub-mark').onclick=()=>markPermanent();
  $('hub-save').onclick=()=>renderSave();
  $('hub-tagws').onclick=()=>renderTagWorkshop();
  $('hub-skillforge').onclick=()=>renderSkillForge();
  $('hub-custom').onclick=()=>renderCustomEditor();
  $('hub-ai').onclick=()=>renderAI();
  $('hub-ach').onclick=()=>renderAchievements();
  $('view').scrollTop=0; window.scrollTo({top:0});
}

function renderMap(){
  if(S.nodeId!=='loc' && S.nodeId!=='map' && S.nodeId!=='class') S._returnNode = S.nodeId;
  S.nodeId='map';
  autoSave();
  updateHUD();
  const v=$('view-map');
  let html = `<div class="panel">
    <div class="scene-chap">回响之城 · 主线世界 · 第 ${S.run} 周目</div>
    <div class="scene-title">回响之城 · 箱庭地图</div>
    <div class="scene-tagline">你醒来的起点世界——三片街区自由探索，主线通向你最初的真相。集齐真相碎片，通往终局。</div>
    <div class="shard-bar">
      <span class="sb-label">真相碎片</span>
      <div class="sb-dots">${[0,1,2].map(i=>`<div class="sb-dot ${i<S.shards?'on':''}"></div>`).join('')}</div>
      <span class="sb-label" style="flex:1;text-align:right">${S.shards}/3 解锁「回响深渊」</span>
    </div>
    <div class="map-grid">`;
  LOCATIONS.forEach(l=>{
    const un = locUnlocked(l);
    html += `<div class="loc-card ${un?'':'locked'}" data-loc="${l.id}">
      <div class="lc-icon">${l.icon}</div>
      <div class="lc-name">${esc(l.name)}</div>
      <div class="lc-desc">${esc(l.desc)}</div>
      ${un? `<div class="lc-spots">探索点 ×${l.spots.filter(s=>!spotLocked(l,s)).length} ｜ ${(S._locDone && S._locDone[l.id])? Object.keys(S._locDone[l.id]).length:0} 已探索</div>` : `<div class="lc-lock">🔒 ${esc(l.lockTxt)}</div>`}
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="map-char"><span class="c-tag">【角色】</span>打开角色 / 背包 / 队伍 / 技能</div>
      <div class="choice" id="map-hub"><span class="c-tag">【枢纽】</span>返回万界冒险枢纽</div>
      <div class="choice" id="map-save"><span class="c-tag">【存档】</span>存档 / 读档</div>
      <div class="choice" id="map-back"><span class="c-tag">【返回】</span>回到之前的地方</div>
    </div></div>`;
  v.innerHTML = html;
  showView('map');
  document.querySelectorAll('.loc-card').forEach(cd=>{
    cd.onclick=()=>{
      const l=locById(cd.dataset.loc);
      if(!l || !locUnlocked(l)) return;
      enterLocation(l.id);
    };
  });
  $('map-char').onclick=()=>{ renderChar(); };
  $('map-hub').onclick=()=>{ renderHub(); };
  $('map-save').onclick=()=>{ renderSave(); };
  $('map-back').onclick=()=>{
    const back = S._returnNode;
    if(back==='loc'){ const l=locById(S._location); if(l){ renderLocation(l); return; } }
    if(NODES[back]) gotoNode(back);
    else renderTitle();
  };
  $('view').scrollTop=0; window.scrollTo({top:0});
}
function enterLocation(locId){
  const l = locById(locId); if(!l) return;
  S._location = locId;
  renderLocation(l);
}
function renderLocation(l){
  S._returnNode = S.nodeId;
  S.nodeId='loc';
  autoSave();
  updateHUD();
  const v=$('view-loc');
  let html = `<div class="panel">
    <div class="scene-chap">箱庭区域 · 第 ${S.run} 周目</div>
    <div class="scene-title">${l.icon} ${esc(l.name)}</div>
    <div class="scene-tagline">${esc(l.desc)}</div>
    ${moodFlavor()}
    ${moodMono()}
    ${moodPrelude()}
    ${weatherBarHtml()}
    ${zoneStateHtml()}
    <div class="spot-list">`;
  l.spots.forEach(s=>{
    const done = spotDone(l,s);
    const locked = spotLocked(l,s);
    const _dgr = done||locked? '' : spotDanger(s);
    const _tag = locked? `🔒 ${esc(s.needTxt||'')}` : done? '✓' : (_dgr==='danger'? '⚠️ 高危' : _dgr==='warn'? '🟡 警戒' : '🟢 安全');
    const _frag = s.frag && !(S.openFrag||{})[s.frag];
    html += `<div class="spot-item ${done?'done':''} ${_dgr?('spot-'+_dgr):''}" data-spot="${s.key||s.node||s.repeat}">
      <div class="sp-ic">${s.ic}</div>
      <div class="sp-main">
        <div class="sp-name">${esc(s.name)}${_frag?' <span style="color:var(--gold)">✦</span>':''}</div>
        <div class="sp-desc">${done? '· 已探索 ·' : esc(s.desc)}${_frag?'<div style="color:var(--gold);font-size:10px;margin-top:2px">✦ 见闻碎片 · 拾取记忆</div>':''}</div>
      </div>
      <span class="sp-tag">${_tag}</span>
    </div>`;
  });
  highRunSpots(l).forEach(m=>{
    html += `<div class="spot-item spot-mem" data-mem="${m.node}">
      <div class="sp-ic">${m.ic}</div>
      <div class="sp-main">
        <div class="sp-name">${esc(m.name)}</div>
        <div class="sp-desc">${esc(m.desc)}</div>
      </div>
      <span class="sp-tag">🌀 高周目</span>
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="loc-tide"><span class="c-tag">【潮汐】</span>回响潮汐 · 彻底打乱街区氛围（-2 回响碎片）</div>
      <div class="choice" id="loc-calm"><span class="c-tag">【安宁】</span>安宁信标 · 安抚街区，危险下降（-8 金币 · 氛围-2）</div>
      <div class="choice" id="loc-provo"><span class="c-tag">【挑衅】</span>挑衅印记 · 引动回响，战斗与掉落提升（-1 命运点 · 氛围+2）</div>
      <div class="choice" id="loc-rest"><span class="c-tag">【休整】</span>原地休整，睡到次日清晨（回复生命）</div>
      <div class="choice" id="loc-back"><span class="c-tag">【地图】</span>返回箱庭地图</div>
    </div></div>`;
  v.innerHTML = html;
  showView('loc');
  document.querySelectorAll('#view-loc .spot-item').forEach(el=>{
    el.onclick=()=>{
      const key = el.dataset.spot;
      const s = l.spots.find(x=>(x.key||x.node||x.repeat)===key);
      if(!s || spotDone(l,s) || spotLocked(l,s)) return;
      activateSpot(l,s);
    };
  });
  document.querySelectorAll('#view-loc .spot-item[data-mem]').forEach(el=>{
    el.onclick=()=>{ gotoNode(el.dataset.mem); };
  });
  $('loc-tide').onclick=()=>{ if((S.echoes||0)<2){ toastBanner('回响碎片不足','需要 2 枚回响碎片','#ff6b6b'); return; } S.echoes-=2; S._mood=moodClamp(rand(13)-6); toastBanner('回响潮汐','街区氛围彻底打乱，新的变数正在成形','#b78df0'); renderLocation(l); };
  $('loc-calm').onclick=()=>{ if(S.gold<8){ toastBanner('金币不足','需要 8 金币','#ff6b6b'); return; } S.gold-=8; S._mood=moodClamp((S._mood||0)-2); toastBanner('安宁信标','街区氛围趋向安宁，危险下降','#5aa7e8'); renderLocation(l); };
  $('loc-provo').onclick=()=>{ if((S.fate||0)<1){ toastBanner('命运点不足','需要 1 命运点','#ff6b6b'); return; } S.fate-=1; S._mood=moodClamp((S._mood||0)+2); toastBanner('挑衅印记','回响被引动，战斗与掉落同步提升','#ff8a6b'); renderLocation(l); };
  $('loc-rest').onclick=()=>{ S._phase=0; S.hp = Math.max(1, Math.min(S.maxHp, S.hp + Math.round(S.maxHp*0.25))); S.mp = Math.min(S.maxMp, S.mp + Math.round(S.maxMp*0.2)); toastBanner('一夜好眠','你睡到了次日清晨，生命与法力得到恢复','#b8cfe0'); renderLocation(l); };
  $('loc-back').onclick=()=>{ renderMap(); };
  $('view').scrollTop=0; window.scrollTo({top:0});
}
/* 第四十三轮：见闻碎片化——周目见闻散布在旧日街区地点，探索时独立拾取、互不串联、不打断主线 */
function openFrag(id){
  const ev = OPENING_EVENTS.find(e=>e.id===id); if(!ev) return;
  (S.openFrag = S.openFrag||{})[id] = true;
  let text = ev.text;
  if(text.indexOf('{world}')>=0){
    try{ const w = WORLDS && WORLDS.length ? WORLDS[rand(WORLDS.length)] : null; text = text.replace('{world}', (w&&w.name)||'万界'); }catch(e){}
  }
  NODES[id] = {id:id, chap:'第一章 · 旧日街区', title:ev.title, tagline:'✦ 见闻碎片', text:text, choices:ev.mk('__loc__')};
  gotoNode(id);
}
function activateSpot(l, s){
  advanceClock();
  if(s.frag && !(S.openFrag||{})[s.frag]){ openFrag(s.frag); return; }
  if(s.node){ if(s.transit) S._pendingTransit = s.transit; gotoNode(s.node); return; }
  if(s.repeat==='loot'){ openLoot(l, s); return; }
  if(s.repeat==='event'){ renderRandomEvent(l); return; }
  if(s.repeat && ENEMIES[s.repeat]){
    S._locReturn = l.id;
    startCombat(s.repeat, '__loc__', 'death', {opMode:false});
    return;
  }
}
function applyEventReward(ev, success){
  const r = success? ev.succ : ev.fail;
  if(!r) return;
  if(r.gold) S.gold += Math.round(r.gold * zoneLootMult());
  if(r.hp){ S.hp = Math.max(1, Math.min(S.maxHp, S.hp + r.hp)); }
  if(r.mp){ S.mp = Math.max(0, Math.min(S.maxMp, S.mp + r.mp)); }
  if(r.fate) S.fate += r.fate;
  if(r.xp) gainXp(r.xp);
  if(r.echo) S.echoes += r.echo;
  if(r.item) S.items.push(r.item);
  if(success && ev && ev.name && ev.name.indexOf('广播')>=0) codexAdd('ct_broad');
  updateHUD();
}



