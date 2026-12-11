/* ---------- 工具 ---------- */
const $ = id => document.getElementById(id);
/* 第四十四轮：随机数可注入种子（setRandSeed 固定 → 测试可复现；默认 Math.random 兜底） */
let _rngSeed = null, _rngState = 0;
function setRandSeed(seed){ _rngSeed = (seed>>>0) || null; _rngState = _rngSeed===null?0:(_rngSeed>>>0); }
function _rngNext(){ if(_rngSeed===null) return Math.random(); _rngState = (_rngState*1664525 + 1013904223) >>> 0; return _rngState / 4294967296; }
function rand(n){ return Math.floor(_rngNext()*n); }
function rint(a,b){ return a + rand(b-a+1); }
function weightedPick(weightArr){
  const total = weightArr.reduce((s,[v,w])=>s+w,0);
  let r = _rngNext()*total;
  for(const [v,w] of weightArr){ if((r-=w)<0) return v; }
  return weightArr[weightArr.length-1][0];
}

/* ---------- 新手引导气泡（渐进解锁 · 每类一次 · 可关闭） ---------- */
const GUIDES = {
  tag:{t:'词条觉醒', h:'你觉醒了第一条永久词条——增益永久留存，越堆越强！去【角色】→【词条工作台】看看：合成、分解、装备，把词条铸成你的力量。'},
  hub:{t:'万界枢纽', h:'欢迎来到万界枢纽——你的冒险大本营！接取万界任务、装配外挂金手指、打理词条、招募队友、自定义剧本……想怎么玩就怎么玩！'},
  mate:{t:'队友入队', h:'队友入队！他们会用【战技】和【终结技】帮你作战——记得在【角色→队伍】里安排出战，三人小队，所向披靡！'},
  die:{t:'轮回不死', h:'第一轮结束？轮回不是失败，是重来一次的机会——金币、天赋、词条、回响碎片全部带进下一轮，越轮回越强！'},
};
function showGuide(id){
  const g = GUIDES[id]; if(!g) return;
  S._guides = S._guides||[];
  if(S._guides.includes(id)) return;
  S._guides.push(id); saveSave();
  let el = document.getElementById('guide-pop');
  if(!el){ el=document.createElement('div'); el.id='guide-pop'; document.body.appendChild(el); }
  el.innerHTML = '<div class="guide-card"><div class="guide-t">📌 '+g.t+'</div><div class="guide-h">'+g.h+'</div><button class="guide-btn" data-action="closeGuide">知道了</button></div>';
  el.style.display = 'block';
}
function closeGuide(){ const el=document.getElementById('guide-pop'); if(el) el.style.display='none'; }

/* ---------- 碎片烙印 · 永久强化 ---------- */
function markLevel(){ let n=0; if(S.permaStat) for(const k in S.permaStat) n+=S.permaStat[k]; return n; }
function markPermanent(){
  if(S.echoes < 20){ alert('回响碎片不足：需要 20 枚（当前 '+S.echoes+' 枚）。通关世界、击杀敌人、以及每一轮轮回都会攒下碎片。'); return; }
  S.echoes -= 20;
  S.permaStat = S.permaStat||{};
  const keys=['str','agi','int','cha','con','per'];
  const k=keys[rand(keys.length)];
  S.permaStat[k]=(S.permaStat[k]||0)+1; S._permSum=(S._permSum||0)+1;
  saveSave(); renderHub(); updateHUD();
  alert('灵魂烙印加深——'+({str:'力量',agi:'敏捷',int:'智力',cha:'魅力',con:'体质',per:'感知'}[k])+' 永久 +1（轮回不灭）！');
}
function canSynthTag(){ const bag=tagBagList(); return TAG_ORDER.some(g=>bag.filter(t=>t.g===g).length>=3); }
function milestoneText(){
  const n=S.totalRuns||0;
  const left=[5,10,20].filter(x=>n<x);
  return left.length? ('下个里程碑 · 轮回 '+left[0]+' 次（命运点/金币/全属性）') : '轮回满级 · 感谢你的坚持';
}

/* HTML 转义：除 & < > 外必须转义引号——esc 的结果会进 value="..." 属性（如 AI 设置回填），
   不转义引号时存储值里的 `"` 可闭合属性并注入 onfocus 等事件处理器（属性上下文自注入）。 */
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&#34;').replace(/'/g,'&#39;'); }

/* ---------- 内心声音（Echo Voice · 借鉴《极乐迪斯科》思维内阁） ---------- */
const ECHO_VOICES = [
  {id:'logic', name:'冷面逻辑', attr:'int', vbonus:4, q:'冷面逻辑',
   desc:'你脑内有个声音永远在拆解利弊：「别急着感动，先算清代价。」', line:'「冷静点——这一步，赢面在谁那边，一目了然。」'},
  {id:'fury', name:'热血心火', attr:'str', vbonus:4, trait:'brave', q:'热血心火',
   desc:'它总在你攥紧拳头时吼出来：「打！怕什么！」', line:'「怕什么，干就完了！」'},
  {id:'mercy', name:'柔软低语', attr:'cha', vbonus:4, trait:'good', q:'柔软低语',
   desc:'它见不得任何人受伤：「帮帮他吧，代价我们来担。」', line:'「他需要帮助——别假装没看见。」'},
  {id:'scheme', name:'棋手低笑', attr:'int', vbonus:3, critN:2, q:'棋手低笑',
   desc:'它总能看到三步之后：「这一局，还有更好的下法。」', line:'「急什么？棋子还没落完。」'},
  {id:'instinct', name:'第六感', attr:'per', vbonus:4, critN:2, q:'第六感',
   desc:'它从不解释，只是提醒：「往左。别问为什么。」', line:'「信我一次，往那边走。」'},
  {id:'echo', name:'回响之忆', attr:'per', vbonus:2, echoFx:1, q:'回响之忆',
   desc:'它是轮回留下的记忆碎片：「这些场景，我好像见过。」', line:'「这一幕……上辈子见过。」'}
];
function voiceById(id){ if(!id) return null; for(const v of ECHO_VOICES) if(v.id===id) return v; return null; }
function rollVoice(){ return ECHO_VOICES[Math.floor(_rngNext()*ECHO_VOICES.length)].id; }

/* ---------- 全局状态 ---------- */
const STORE_KEY = 'echo-city-save-v1';
const S = {
  run:1, echoes:0, totalRuns:0, bestProgress:0, finishedEndings:[],
  hp:0, maxHp:0, mp:0, maxMp:0, gold:0, fate:0, items:[], talents:[],
  level:1, xp:0, cls:null, skills:[], skillPool:[], equip:{weapon:null,armor:null,trinket:null},
  favor:{}, trust:{},
  roster:[], party:[],
  shards:0, _locDone:{}, permaStat:{}, _milestones:[], _guides:[],
  stats:{str:0,agi:0,int:0,cha:0,con:0,per:0}, voice:null, _lastCheck:null, _rerollPending:false, _pendingDice:null, _pendingTransit:null, _rerollCount:0, _critStreak:0, _badStreak:0, _seenNodes:[], _curNode:null, _pendingWinNode:null, _mood:0, _legacyMood:0, _acts:{comfort:0,smite:0,loot:0}, _memoryVisions:0, _phase:0, _weather:'calm', _codex:{}, _codexLineDone:{},
  _permFateBonus:0, _permXp:0, _questDone:[],
  flag:{}, nodeId:null, customClasses:[], customSkills:{}, worldsCleared:[], tagBag:[], equippedTags:[], worldStory:{}, storyDone:[], wsVars:{}, aiCleared:[], aiApi:null, surv:null, survBest:{}, survCleared:[]
};
/* 读档兜底：记录初始状态快照；loadSlot 用它补齐旧版 / 不完整存档快照缺失的字段（如 _locDone）。 */
const S_DEFAULTS = JSON.parse(JSON.stringify(S));
function freshSaveDefault(key){
  const value = _SAVE_DEFAULTS[key];
  if(Array.isArray(value)) return [];
  if(value && typeof value==='object') return {};
  return value;
}
function loadSave(){
  try{
    const raw = storageGet(STORE_KEY);
    const d = raw ? JSON.parse(raw) : null;
    if(d && typeof d==='object' && !Array.isArray(d)){
      for(const k of STATE_KEYS.cross.concat(STATE_KEYS.arena)){
        S[k] = d[k] || freshSaveDefault(k);
      }
    }
  }catch(_){}
  const _ccs=storageGet('echo_custom_classes'); if(_ccs){ try{ S.customClasses=JSON.parse(_ccs)||[]; }catch(_){} }
  const _csk=storageGet('echo_custom_skills'); if(_csk){ try{ S.customSkills=JSON.parse(_csk)||{}; }catch(_){} }
  loadAIApi();  // AI 引擎配置走独立键 echo_ai_api（不进存档白名单），启动 / 读档后恢复
  if(S.cls && !classById(S.cls)){ S.cls=null; }  // 自定义职业资产缺失时自愈，避免渲染崩溃
}
/* ---------- 第四十四轮：存档键显式登记（STATE_KEYS） ----------
   新增需入档的状态字段：必须在 STATE_KEYS 按分组登记，saveSave/loadSave 由清单驱动；
   冒烟断言 assertStateKeys() 校验清单键均在 S 上存在，缺失即报。 */
const STATE_KEYS = {
  cross: ['run','echoes','totalRuns','bestProgress','finishedEndings','permaStat','_milestones','_guides','achievements','voice','favor','trust','_wins','_fumbTotal','_permSum','_runCrits','_codex','_codexLineDone','_deaths','_rerolls','_clsClears','title','_seenNodes','customClasses','customSkills','_permFateBonus','_permXp','_questDone'],
  arena: ['tagBag','equippedTags','worldStory','storyDone','wsVars','aiCleared','survBest','survCleared','quality']
};
const _SAVE_DEFAULTS = { run:1, echoes:0, totalRuns:0, bestProgress:0, finishedEndings:[], permaStat:{}, _milestones:[], _guides:[], achievements:[], voice:null, favor:{}, trust:{}, _wins:0, _fumbTotal:0, _permSum:0, _runCrits:0, _codex:{}, _codexLineDone:{}, _deaths:0, _rerolls:0, _clsClears:{}, title:'', _seenNodes:[], customClasses:[], customSkills:{}, _permFateBonus:0, _permXp:0, _questDone:[], tagBag:[], equippedTags:[], worldStory:{}, storyDone:[], wsVars:{}, aiCleared:[], survBest:{}, survCleared:[], quality:'full' };
function assertStateKeys(){
  const _all = STATE_KEYS.cross.concat(STATE_KEYS.arena);
  return { total: _all.length, missing: _all.filter(k => !(k in S)) };
}
function saveSave(){
  try{
    const _out = {}, _all = STATE_KEYS.cross.concat(STATE_KEYS.arena);
    for(const _k of _all){ _out[_k] = (S[_k] === undefined) ? _SAVE_DEFAULTS[_k] : S[_k]; }
    return storageSet(STORE_KEY, JSON.stringify(_out));
  }catch(_){ return false; }
}
/* ---------- 存档 / 读档（完整状态） ---------- */
const SAVE_PREFIX='echo_city_save_';
function saveSlot(slot){
  try{
    if(!S.cls){ try{ toastBanner('⚠ 尚未入世', '请先选择职业入世后再存档。', '#ffb64d'); }catch(_){}
      return false;
    }
    const snap = JSON.parse(JSON.stringify(S));
    // AI 引擎配置单独存在独立键：整快照不含 API Key，避免明文密钥写进存档文件。
    if(snap.aiApi && typeof snap.aiApi==='object') delete snap.aiApi.key;
    if(snap.nodeId==='save') snap.nodeId = S._returnNode || 'map';
    const info = {
      v:2, t:Date.now(), slot,
      label: (S.cls? classById(S.cls).name : '未选职业')+' · Lv'+S.level,
      sub: (S.run>1? '第'+S.run+'周目 · ':'') + (S.nodeId? locLabel(S.nodeId) : '主菜单'),
      data: snap
    };
    const ok=storageSet(SAVE_PREFIX+slot, JSON.stringify(info));
    if(!ok && !S._storageWarned){ S._storageWarned=true; setTimeout(function(){ try{ toastBanner('⚠ 存储不可用', '本环境禁止本地存储（如无痕模式）——进度仅保存在内存，刷新会丢失。', '#ffb64d'); }catch(_){} }, 60); }
    return true;
  }catch(e){
    if(e && e.name==='QuotaExceededError' && !S._quotaWarned){ S._quotaWarned=true; setTimeout(function(){ try{ toastBanner('⚠ 存档空间不足', '已尽力保存；可清理旧存档或浏览器存储空间。', '#ffb64d'); }catch(_){} }, 60); }
    return false;
  }
}
function locLabel(nid){
  if(nid==='map') return '箱庭地图';
  if(nid==='loc'){ const l=locById(S._location); return l? l.name : '区域'; }
  if(nid==='char') return '角色面板';
  if(nid==='combat') return '战斗中';
  if(NODES[nid]) return NODES[nid].title || nid;
  return nid||'菜单';
}
function hasSlot(slot){ return !!storageGet(SAVE_PREFIX+slot); }
function slotInfo(slot){ try{ return JSON.parse(storageGet(SAVE_PREFIX+slot)); }catch(e){ return null; } }
function deleteSlot(slot){ try{ storageRemove(SAVE_PREFIX+slot); }catch(e){} }

/* ===== 第十九轮：性能与容错（存储兜底/多槽自动存档/战斗日志裁剪/画质档位） ===== */
const AUTO_KEY='echo-city-auto-idx';
/* 战斗日志 DOM 裁剪：仅常驻最近 15 条，更早历史折叠查看（防几十回合后 DOM 爆炸） */
/* 战斗日志上限：长战斗只保留最近 N 条，更早的在写入时裁掉并累计省略条数（历史面板提示已省略） */
const BATTLE_LOG_LIMIT = 200;
function toggleBattleHist(){
  if(!CB) return;
  CB._showHist=!!CB._showHist;
  const el=$('battle-log'); if(!el) return;
  const log=CB._log||[];
  const dropped=Math.max(0, CB._logDropped||0);
  const hist=log.length-15;
  const btn=(hist>0||dropped>0)?'<div class="blog-hist" data-action="toggleBattleHist">'+(CB._showHist?'▼ 收起历史':'▲ 查看更早 '+(Math.max(0,hist)+dropped)+' 条')+'</div>':'';
  const omitted=dropped>0?'<div class="blog-drop">…更早的 '+dropped+' 条已省略</div>':'';
  el.innerHTML=btn+omitted+(CB._showHist? log.join('<br>') : log.slice(-15).join('<br>'));
  el.scrollTop=el.scrollHeight;
}
/* 分级画质：全效 / 精简 / 极速 */
function applyQuality(){
  const q=S.quality||'full';
  try{ document.body.setAttribute('data-q', q); }catch(e){}
}
function cycleQuality(){
  const seq=['full','lite','fast'];
  const q=S.quality||'full';
  S.quality=seq[(seq.indexOf(q)+1)%seq.length];
  applyQuality(); saveSave();
  const nm={full:'全效',lite:'精简',fast:'极速'};
  toastBanner('🎛 画质 · '+nm[S.quality], S.quality==='fast'?'极速模式：所有动画关闭，纯文字瞬间呈现，最适合低配或速刷。':'已切换，动画与特效相应调整。', '#7fe0d0');
  renderTitle();
}
/* 全局错误捕获：记录并温和提示（不弹窗打断） */
window.addEventListener('error', function(e){
  try{
    window._errCount=(window._errCount||0)+1;
    const msg = (e && e.message ? String(e.message) : 'unknown')
      + (e && e.filename ? ' @' + String(e.filename).split('/').pop() + ':' + (e.lineno||'?') : '');
    window._errLog = window._errLog || [];
    window._errLog.push({t:Date.now(), m:msg});
    if(window._errLog.length>20) window._errLog.splice(0, window._errLog.length-20);
    try{ const prev=JSON.parse(storageGet('echo_err_log')||'[]'); prev.push({t:Date.now(), m:msg}); while(prev.length>20) prev.shift(); storageSet('echo_err_log', JSON.stringify(prev)); }catch(_){}
    if(typeof console!=='undefined' && console.error){ try{ console.error('[回响之城·故障]', msg); }catch(_){} }
    if(window._errCount<=3){ setTimeout(function(){ try{ toastBanner('⚠ 游戏遇到小故障 #'+window._errCount, msg.slice(0,72)+'… 已记录，刷新可恢复进度。', '#ffb64d'); }catch(_){} }, 400); }
  }catch(_){}
});
/* 离开提示：进行中误关/误刷给一次确认 */
window.addEventListener('beforeunload', function(e){
  try{
    if(S && S.nodeId && ['title','talent','class','ending'].indexOf(S.nodeId)<0){
      e.preventDefault(); e.returnValue='';
    }
  }catch(_){}
});
/* 多槽自动存档：3 槽循环覆盖 + 保留「auto」为最新，刷新可恢复 */
function autoSave(){
  let idx=0; try{ idx=parseInt(storageGet(AUTO_KEY)||'0',10)||0; }catch(e){}
  storageSet(AUTO_KEY, String(idx+1));
  saveSlot('auto'+(idx%3));
  saveSlot('auto');
  showSaveToast();
}

function loadSlot(slot){
  const info = slotInfo(slot); if(!info || !info.data) return false;
  try{
    const d = info.data;
    if(!d.cls){ try{ toastBanner('⚠ 无效存档', '该存档未选择职业，已忽略。', '#ffb64d'); }catch(_){}
      return false;
    }
    for(const k in S) delete S[k];
    // 旧版 / 不完整存档快照可能缺字段（例如 _locDone）：先铺默认初始状态再覆盖存档值，
    // 避免 Object.assign 后 S 上缺键，在 renderMap / renderLocation 等处以 undefined 解引用崩溃。
    Object.assign(S, JSON.parse(JSON.stringify(S_DEFAULTS)), d);
    if(!S._locDone || typeof S._locDone!=='object' || Array.isArray(S._locDone)) S._locDone={};
    loadAIApi();  // 读档后恢复独立键里的 AI 引擎配置（快照本身不含 key）
    return true;
  }catch(e){ return false; }
}
function resumeFromSave(slot){
  if(!loadSlot(slot)) return false;
  updateHUD();
  const nid = S.nodeId;
  if(nid==='map'||nid==='hub') renderHub();
  else if(nid==='loc'){ const l=locById(S._location); if(l) renderLocation(l); else renderMap(); }
  else if(nid==='char') renderChar();
  else if(nid==='combat'){ const l=locById(S._location); if(l) renderLocation(l); else renderMap(); }
  else if(NODES[nid]) gotoNode(nid);
  else renderMap();
  return true;
}
function renderSave(){
  S._returnNode = S.nodeId;
  S.nodeId='save';
  updateHUD();
  const v=$('view-save');
  const fmt = t => { if(!t) return '—'; const d=new Date(t); return (d.getMonth()+1)+'月'+d.getDate()+'日 '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
  const slots = [
    ['auto','自动存档'],
    ['slot1','存档位 1'],
    ['slot2','存档位 2'],
    ['slot3','存档位 3']
  ];
  let html = `<div class="panel">
    <div class="scene-chap">回响之城 · 第 ${S.run} 周目</div>
    <div class="scene-title">💾 存档 / 读档</div>
    <div class="scene-tagline">自动存档会在进出地图 / 区域时自动写入；手动存档可以随时保留当前进度。读档后从存档位置继续。</div>
    <div class="save-grid">`;
  slots.forEach(([id,name])=>{
    const info = slotInfo(id);
    const empty = !info;
    html += `<div class="save-slot ${empty?'empty':''}">
      <div class="ss-head"><span class="ss-name">${name}</span><span class="ss-time">${info? fmt(info.t) : '空'}</span></div>
      <div class="ss-label">${info? esc(info.label||'') : '（没有存档）'}</div>
      <div class="ss-sub">${info? esc(info.sub||'') : ''}</div>
      <div class="ss-acts">
        ${id!=='auto'? `<span class="sbtn primary" data-a="save" data-s="${id}">💾 存档</span>`:''}
        ${info? `<span class="sbtn" data-a="load" data-s="${id}">▶ 读取</span>`:''}
        ${id!=='auto'&&info? `<span class="sbtn danger" data-a="del" data-s="${id}">🗑 删除</span>`:''}
      </div>
    </div>`;
  });
  html += `</div>
    <div class="choices">
      <div class="choice" id="save-back"><span class="c-tag">【返回】</span>返回</div>
    </div></div>`;
  v.innerHTML = html;
  showView('save');
  document.querySelectorAll('#view-save [data-a]').forEach(el=>{
    el.onclick=()=>{
      const a=el.dataset.a, s=el.dataset.s;
      if(a==='save'){ saveSlot(s); renderSave(); }
      else if(a==='del'){ deleteSlot(s); renderSave(); }
      else if(a==='load'){
        if(resumeFromSave(s)){ /* 已跳转 */ }
      }
    };
  });
  $('save-back').onclick=()=>{
    const back = S._returnNode;
    if(back==='map') renderMap();
    else if(back==='loc'){ const l=locById(S._location); if(l) renderLocation(l); else renderMap(); }
    else if(NODES[back]) gotoNode(back);
    else renderTitle();
  };
  $('view').scrollTop=0; window.scrollTo({top:0});
}
const itemById = id => ITEMS.find(i=>i.id===id);
const skillById = id => SKILLS[id] || (S.customSkills||{})[id];
const classById = id => CLASSES.find(c=>c.id===id) || (S.customClasses||[]).find(c=>c.id===id);
const worldById = id => WORLDS.find(w=>w.id===id);
const teammateById = id => TEAMMATES.find(m=>m.id===id);
function xpNeed(level){ return 50 + level*30; }

/* 队伍：招募 / 上阵切换 */
function recruitTeammate(id){
  const m = teammateById(id); if(!m) return false;
  if(S.roster.includes(id)) return false;
  S.roster.push(id);
  showGuide('mate');
  if(S.party.length<3 && !S.party.includes(id)) S.party.push(id);
  updateHUD();
  return true;
}
function toggleParty(id){
  const m = teammateById(id); if(!m || !S.roster.includes(id)) return;
  const i = S.party.indexOf(id);
  if(i>=0) S.party.splice(i,1);
  else if(S.party.length<3) S.party.push(id);
  updateHUD();
}
/* 队友战斗效果：开场被动（startCombat 调用） */
function applyAllyPassives(){
  S.flag._allyDoubleMp=false; S.flag._allyMit=0; S.flag._allyGold=0;
  if(!S.party.length) return;
  S.party.forEach(id=>{
    const m = teammateById(id); if(!m || !m.onStart) return;
    m.onStart();
  });
  updateHUD();
}
/* 队友每回合效果（endEnemyTurn 调用） */
function allyPerTurn(){
  if(!S.party.length) return;
  let changed=false;
  S.party.forEach(id=>{
    if(CB && CB.team){ const t=teamMember(id); if(t && t.down) return; } // 倒地队友被动失效
    const m = teammateById(id); if(!m || !m.perTurn) return;
    const mpBefore=S.mp; m.perTurn(); if(S.mp!==mpBefore) changed=true;
  });
  if(changed) updateHUD();
}

/* 装备属性合计 */
function equipBonus(){
  const b={str:0,agi:0,int:0,cha:0,con:0,per:0,atk:0,mit:0};
  ['weapon','armor','trinket'].forEach(slot=>{
    const it = S.equip[slot] && itemById(S.equip[slot]);
    if(!it) return;
    if(it.equip){ for(const k in it.equip){ if(k in b) b[k]+=it.equip[k]; } }
    if(it.mit) b.mit += it.mit;
    if(it.atk) b.atk += it.atk;
  });
  return b;
}
