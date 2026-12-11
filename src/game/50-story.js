/* ---------- 骰子系统（安科） ---------- */
function roll100(){ return rand(100)+1; }
function critRange(){ return (S.talents.includes('fate')?12:8) + (hasTagFx('crit')?6:0) + (hasTagFx('luck')?6:0) + (hasTagFx('omni')?2:0); }

/* ===== 第十八轮：骰子彩蛋 / 成就图鉴 / 战斗倍速 ===== */
const ACHIEVEMENTS = [
  {id:'first-blood', n:'初试锋芒', d:'首次赢得一场战斗胜利', echo:2},
  {id:'first-world', n:'破界初旅', d:'首次通关一个世界', echo:5},
  {id:'world-3', n:'三界行者', d:'累计通关 3 个世界', echo:10},
  {id:'world-10', n:'万界之主', d:'累计通关 10 个世界', echo:20},
  {id:'run-1', n:'初入轮回', d:'完成第一次轮回', echo:3, fate:1},
  {id:'gold-500', n:'万贯家财', d:'金币达到 500', echo:5},
  {id:'tags-5', n:'词条收藏家', d:'词条背包拥有 5 个词条', echo:5},
  {id:'crit-3', n:'欧皇附体', d:'连续掷出 3 次大成功', fate:2},
  {id:'fumb-5', n:'非酋见证', d:'累计遭遇 5 次大失败', fate:2},
  {id:'perma-10', n:'烙印初成', d:'碎片烙印累计 +10 全属性', echo:8},
  // —— 困难档（高奖励 · 紫色）——
  {id:'deathless-run', n:'一命通关', d:'单局 0 死亡通关一个世界', echo:15, fate:2, tier:2, title:'无伤轮回者'},
  {id:'dgrade-clear', n:'白手起家', d:'使用 D/C 级天赋通关一个世界', echo:12, fate:2, tier:2},
  {id:'solo-3', n:'独行侠', d:'单职业累计通关 3 个世界', echo:15, tier:2},
  {id:'world-20', n:'寰宇征服', d:'累计通关 20 个世界', echo:30, tier:2, title:'万界归宗'},
  {id:'gold-2000', n:'富可敌国', d:'金币达到 2000', echo:10, tier:2},
  {id:'nofate-1', n:'顺天而行', d:'全程不用重掷通关一个世界', echo:20, fate:3, tier:2, title:'顺天者'},
  // —— 隐藏档（彩蛋 · 金色）——
  {id:'fumb-streak', n:'三连非酋', d:'连续 3 次大失败（非酋的慰藉）', fate:3, tier:3, title:'非酋之王'},
  {id:'reroll-30', n:'命运拨弄者', d:'累计重掷 30 次命运', echo:15, fate:2, tier:3, title:'时间线拧麻花大师'},
];
function achDone(id){ return (S.achievements||[]).includes(id); }
function toastBanner(title, desc, color){
  let el=document.getElementById('ach-toast');
  if(!el){ el=document.createElement('div'); el.id='ach-toast'; document.body.appendChild(el); }
  el.innerHTML='<div class="at" style="border-color:'+(color||'#7fe0d0')+'"><div class="at-t">'+esc(title)+'</div><div class="at-d">'+esc(desc)+'</div></div>';
  el.classList.add('show');
  clearTimeout(el._t); el._t=setTimeout(function(){ el.classList.remove('show'); }, 3200);
}
function grantAch(id){
  if(!S.achievements) S.achievements=[];
  if(S.achievements.includes(id)) return;
  const a=ACHIEVEMENTS.find(function(x){ return x.id===id; }); if(!a) return;
  S.achievements.push(id);
  if(a.echo) S.echoes+=a.echo;
  if(a.fate) S.fate+=a.fate;
  if(a.title) S.title=a.title;   // 称号系统：解锁即佩戴（后解锁覆盖，取最新成就称号）
  saveSave(); updateHUD();
  let rw=''; if(a.echo) rw+='回响碎片 +'+a.echo+' '; if(a.fate) rw+='命运点 +'+a.fate;
  toastBanner('🏆 成就解锁 · '+a.n, a.d+(rw? '（'+rw+'）':''));
}
function checkAchievements(){
  if(!S) return;
  if((S._wins||0)>=1) grantAch('first-blood');
  if((S.worldsCleared||[]).length>=1) grantAch('first-world');
  if((S.worldsCleared||[]).length>=3) grantAch('world-3');
  if((S.worldsCleared||[]).length>=10) grantAch('world-10');
  if((S.totalRuns||0)>=1) grantAch('run-1');
  if(S.gold>=500) grantAch('gold-500');
  if((S.tagBag||[]).length>=5) grantAch('tags-5');
  if((S._fumbTotal||0)>=5) grantAch('fumb-5');
  if((S._permSum||0)>=10) grantAch('perma-10');
}
function renderAchievements(){
  S._returnNode=S.nodeId; S.nodeId='ach'; updateHUD();
  checkAchievements();
  const v=$('view-char');
  let html=`<div class="panel">
    <div class="scene-chap">图鉴 · 第 ${S.run} 周目</div>
    <div class="scene-title">万界图鉴 · 成就</div>
    <div class="scene-tagline">每一步都算数——战斗、探索、骰运、轮回，都会在这里留下痕迹。达成成就领取回响碎片与命运点。</div>
    <div style="font-size:12px;color:var(--cyan);letter-spacing:.15em;margin-top:16px">已解锁 ${(S.achievements||[]).length}/${ACHIEVEMENTS.length}</div>
    <div class="ach-grid">`;
  ACHIEVEMENTS.forEach(function(a){
    const done=achDone(a.id);
    let rw=''; if(a.echo) rw+='碎片 +'+a.echo+' '; if(a.fate) rw+='命运 +'+a.fate;
    const tierTxt = a.tier===3?'<span class="a-tier a-tier-h">隐藏</span>':a.tier===2?'<span class="a-tier a-tier-d">困难</span>':'';
    html+=`<div class="ach-card${done?' a-on':''}${a.tier===3?' a-hide':a.tier===2?' a-hard':''}">${done?'🏆':'🔒'}${tierTxt}<div class="a-n">${esc(a.n)}</div><div class="a-d">${esc(a.d)}</div><div class="a-r">${rw}</div>${done?'<div class="a-ok">已达成</div>':''}</div>`;
  });
  html+=`</div>
    <div class="choices"><div class="choice" id="ach-close"><span class="c-tag">【返回】</span>返回</div></div>
  </div>`;
  v.innerHTML=html; showView('char');
  $('ach-close').onclick=function(){ closeChar(); };
}
/* 骰子彩蛋：连续大成功 → 天选之人；连续大失败 → 非酋的慰藉 */
function diceEaster(kind){
  if(kind==='crit'){
    S._critStreak=(S._critStreak||0)+1; S._fumbStreak=0; S._runCrits=(S._runCrits||0)+1;
    if(S._critStreak>=3){
      S._critStreak=0; grantAch('crit-3');
      const pool=TAG_POOL.filter(function(t){ return t.g==='A'||t.g==='S'; });
      if(pool.length){ const t=pool[rand(pool.length)]; S.tagBag=S.tagBag||[]; S.tagBag.push(t.id);
        toastBanner('🎰 天选之人！', '三连大成功！系统被你的欧气震得说不出话，随手甩出一枚「'+t.n+'」塞进你的词条背包，还多给了 1 点命运点。', '#ffb64d');
        S.fate=(S.fate||0)+1; saveSave(); updateHUD(); }
    }
  } else if(kind==='fumb'){
    S._fumbStreak=(S._fumbStreak||0)+1; S._critStreak=0; S._fumbTotal=(S._fumbTotal||0)+1;
    if(S._fumbStreak>=3){
      S._fumbStreak=0;
      grantAch('fumb-streak');   // 第三十一轮：隐藏成就「三连非酋」
      S._consolation=true; S.echoes=(S.echoes||0)+2; saveSave(); updateHUD();
      toastBanner('😢 非酋的慰藉', '三连大失败，连系统都看不下去了——硬塞给你一颗「下次判定必定大成功」的后悔药，外加 2 枚回响碎片压压惊。', '#7fe0d0');
      checkAchievements();
    }
  }
}
/* 战斗连打倍速切换：1x → 2x → 3x */
function combatSpeedToggle(){
  if(!CB) return;
  const r=[1,2,3];
  const i=r.indexOf(CB._speed||1);
  CB._speed=r[(i+1)%r.length];
  if(CB.auto){ clearInterval(CB._autoTimer); CB._autoTimer=setInterval(combatAutoStep, Math.round(300/(CB._speed||1))); }
  combatLog('—— 连打速度已切到 '+CB._speed+'x'+(CB._speed>1?'（眼睛要跟不上啦）':'（养生模式，稳稳地打）'), 'ok');
  renderCombat();
}

function runCheck(stat, dc, label){
  if(S._consolation){ S._consolation=false; const _c=critRange(); return {stat:stat,dc:dc,label:label,roll:Math.max(1,_c),mod:0,total:999,crit:true,fumb:false,success:true,rerolled:false,consoled:true}; }
  /* 动态仁慈：连续失败悄悄降难度、连续成功略升、三次失败赠一次免费重掷（不提示，保持命运感） */
  S._checkHist = S._checkHist||{};
  const key = String(label)+'|'+dc;
  const h = S._checkHist[key] || {fail:0, succ:0};
  let effDc = dynDcAdjust(dc);
  if(h.fail>=2) effDc -= 5;
  if(h.fail>=4) effDc -= 5;
  if(h.succ>=3 && dc>=50) effDc += 3;
  let roll = roll100();
  let rerolled=false;
  if(roll>=98 && S.talents.includes('fate')){ rerolled=true; roll=roll100(); }
  const crit = roll<=critRange();
  const fumb = roll>=98;  // 天命护体：大失败只余 2%
  const mod = statValue(stat) + checkBonus(stat) + zoneCheckMod();
  const total = roll + mod;
  let success = crit ? true : (total>=effDc);
  if(!success && !crit && h.fail>=3 && !rerolled && !fumb){
    // 免费重掷（仁慈）：连续 3 次败在同一判定后，命运拉你一把
    rerolled=true;
    roll=roll100();
    const c2 = roll<=critRange();
    const f2 = roll>=98;
    const t2 = roll + mod;
    const s2 = c2 ? true : (t2>=effDc);
    h.fail = 0; h.succ = s2 ? h.succ+1 : 0;
    S._checkHist[key]=h;
    return {stat,dc:effDc,label,roll,mod,total:t2,crit:c2,fumb:f2,success:s2,rerolled,mercy:true};
  }
  if(success){ h.succ++; h.fail=0; } else { h.fail++; h.succ=0; }
  S._checkHist[key]=h;
  return {stat,dc:effDc,label,roll,mod,total,crit,fumb,success,rerolled};
}

/* ===== 键盘快捷键（第十七轮 · 不打断沉浸的高效操作） =====
   剧情：空格/回车继续 · 1-9 快速选选项
   战斗：Q 普攻 · E 终结技 · 1/2/3 技能
   全局：B 角色/背包 · M 枢纽地图 · Esc 关闭引导 */
document.addEventListener('keydown', function(e){
  const t = e.target;
  if(t && (t.tagName==='INPUT' || t.tagName==='TEXTAREA' || t.isContentEditable)) return;
  const cv = document.getElementById('view-combat');
  const inCombat = cv && cv.classList.contains('active');
  const k = e.key;
  if(inCombat){
    if(k==='q'||k==='Q'){ const a=document.querySelector('#combat-actions .cact'); if(a){e.preventDefault(); a.click();} return; }
    if(k==='e'||k==='E'){ const a=[...document.querySelectorAll('#combat-actions .cact')].find(x=>(x.textContent||'').includes('终结技')); if(a){e.preventDefault(); a.click();} return; }
    if(/^[1-3]$/.test(k)){ const sk=document.querySelectorAll('#skill-grid .skill-card'); const i=parseInt(k)-1; if(sk[i] && !sk[i].classList.contains('locked')){e.preventDefault(); sk[i].click();} return; }
    return;
  }
  if(/^[1-9]$/.test(k)){
    const box=document.getElementById('scene-choices') || document.querySelector('.view.active .choices');
    if(box){ const opts=box.querySelectorAll('.choice'); const i=parseInt(k)-1; if(opts[i]){e.preventDefault(); opts[i].click();} }
    return;
  }
  if(k===' '||k==='Enter'){
    const btns=document.querySelectorAll('.view.active .choice');
    let done=false;
    for(const b of btns){
      const txt=b.textContent||''; const id=b.id||'';
      if(id.indexOf('continue')>=0 || id.indexOf('next')>=0 || id.indexOf('accept')>=0 || txt.indexOf('继续')>=0){ e.preventDefault(); b.click(); done=true; break; }
    }
    if(!done && btns.length===1){ e.preventDefault(); btns[0].click(); }
    return;
  }
  if(k==='Escape'){ closeGuide(); return; }
  const nid = (typeof S!=='undefined' && S && S.nodeId) ? S.nodeId : '';
  const busy = ['title','talent','class','ending'].indexOf(nid)>=0;
  if(busy) return;
  if(k==='b'||k==='B'){ e.preventDefault(); renderChar(); return; }
  if(k==='m'||k==='M'){ e.preventDefault(); renderHub(); return; }
});

/* 自动存档提示：进度已保存（节流 3 秒，避免连续闪烁） */
function showSaveToast(){
  const now=Date.now();
  if(S._lastSaveToast && now-S._lastSaveToast<3000) return;
  S._lastSaveToast=now;
  let el=document.getElementById('save-toast');
  if(!el){ el=document.createElement('div'); el.id='save-toast'; el.innerHTML='<div class="st"><span class="st-ico"></span>进度已保存</div>'; document.body.appendChild(el); }
  el.classList.add('show');
  clearTimeout(el._t);
  el._t=setTimeout(function(){ el.classList.remove('show'); }, 1100);
}

function diceLog(res){
  const e=$('dice-log'); if(!e) return;
  let line = `【骰】${res.label}｜1d100 = ${res.roll}`;
  if(res.mod!==0) line += ` ${res.mod>0?'+':''}${res.mod}`;
  line += ` = ${res.total} ／ 难度 ${res.dc}`;
  let cls='ok';
  if(res.crit){ line += '　大成功！'; cls='crit'; }
  else if(res.fumb){ line += '　大失败！'; cls='fumb'; }
  else if(res.success){ line += '　判定成功'; }
  else { line += '　判定失败'; cls='fumb'; }
  if(res.rerolled) line += '（天命之子·自动重掷）';
  e.innerHTML = `<span class="${cls}">${line}</span>`;
  e.classList.add('show');
  S._pendingDice = `<span class="${cls}">${line}</span>`;
}

/* ---------- 节点渲染 ---------- */
function gotoNode(id){
  if(id==='death'){ showDeathSettlement(); return; }
  if(id==='__map__'){ renderMap(); return; }
  if(id==='__loc__'){ const l=locById(S._locReturn||S._location); if(l){ renderLocation(l); return; } renderMap(); return; }
  const n = NODES[id];
  if(!n){ renderTitle(); return; }
  // 节点到达钩子
  if(NODE_ARRIVAL[id]) NODE_ARRIVAL[id]();
  S.nodeId = id;
  updateHUD();
  renderScene(n);
}

/* ===== 第二十轮：跨周目态度系统（执念生成回响·轮回承载未竟） ===== */
function npcTouch(key, fav, tr){ S.favor[key]=(S.favor[key]||0)+(fav||0); S.trust[key]=(S.trust[key]||0)+(tr||0); }
function npcTier(key){
  const t=S.trust[key]||0, run=S.run||1;
  if(t>=25 || run>=10) return 4;  // 宿命
  if(t>=12 || run>=5) return 3;   // 熟稔
  if(t>=4  || run>=2) return 2;   // 既视感
  return 1;                        // 陌生试探
}
function npcName(key, tier){
  const nm={linwan:['那团回响','那个女孩','林晚','那个傻姑娘'], merchant:['灰袍人','那个商人','老灰','老家伙'], cat:['那只猫','那只老猫','老猫','城主猫']}[key]||['它','它','它','它'];
  return nm[tier-1]||nm[0];
}
let CORNER_BASE=null;
function patchCorner(){
  const n=NODES['c1_e1a']; if(!n) return;
  if(!CORNER_BASE){ CORNER_BASE={text:n.text, choices:JSON.parse(JSON.stringify(n.choices))}; }
  const b=CORNER_BASE;
  const tier=npcTier('linwan'), fav=S.favor['linwan']||0, nm=npcName('linwan',tier);
  let lead='';
  if(fav<-10){ lead='你离得还远，她就开始剧烈扭曲，发出尖锐的嘶鸣。她认得你的手段——或者说，她的执念记得。\n\n'; }
  else if(fav>0 && tier>=3){ lead='雨下得真大。她站在那里，像被全世界忘了，却还在等人。你认得这把钥匙，认得她弯腰的弧度。\n\n'; }
  else if(tier>=2){ lead='你下意识放轻了脚步。好像上一次，你走得太重，惊到她了。\n\n'; }
  n.text=(lead||'')+(b.text||'');
  const ch=[], base=b.choices;
  const soothe=JSON.parse(JSON.stringify(base[0]));
  let dc=52;
  if(tier>=2) dc-=5;
  if(tier>=3) dc-=5;
  if(fav>0) dc-=10;
  if(fav<-10) dc+=15;
  dc=Math.max(15, Math.min(90, dc));
  if(tier>=3){ soothe.desc='你见过太多次了——蹲下，放轻呼吸，把手伸向她的执念（难度 · 熟门熟路）'; }
  else { soothe.desc='她的执念很深，想安抚她并不容易（难度 '+(dc>=65?'· 极难':dc>=50?'· 相当困难':dc>=35?'· 有点棘手':'· 已有松动')+'）'; }
  soothe.dc=dc;
  ch.push(soothe);
  if(tier>=2){
    ch.push({text:'叫她的名字……',tag:'既视感',desc:'你好像记得，她叫什么来着？（隐藏判定）',kind:'check',stat:'per',dc:tier>=3?38:45,
      succ:'c1_ghost_peace_crit',fail:'c1_ghost_aggro',succCrit:'c1_ghost_peace_crit',failFumb:'c1_ghost_aggro_fumb',
      succText:'（隐藏判定·既视感）“……'+nm+'。”名字脱口而出。\n\n她猛地抬头——这一次，她没有害怕。\n\n【印象：她记得你了】\n\n她缓缓把钥匙放进你手心，身形安定下来。'});
  }
  if(tier>=3){
    ch.push({text:'“别等了，他不会来了。”',tag:'真相',desc:'告诉她真相，直接消解执念（高难度）',kind:'check',stat:'cha',dc:68,
      succ:'c1_ghost_peace',fail:'c1_ghost_aggro',succCrit:'c1_ghost_peace_crit',failFumb:'c1_ghost_aggro_fumb',
      succText:'（1d100+魅力 判定成功）你直视她：“别等了，他不会来了。”\n\n她愣住，然后……流下一滴数据泪。\n\n“谢谢。”她说。钥匙落在你手心，她终于消散。\n\n【获得：旧城钥匙】'});
  }
  if(tier>=4){
    ch.push({text:'替她等',tag:'宿命',desc:'站到她的位置：“我替你等。”（隐藏支线）',kind:'check',stat:'per',dc:60,
      succ:'c1_ghost_give',fail:'c1_ghost_aggro',succCrit:'c1_ghost_give_crit',failFumb:'c1_ghost_aggro_fumb',
      succText:'你站到她的位置，接过钥匙：“我替你等。”\n\n她怔怔看着你，终于露出一丝极淡的笑。\n\n钥匙在你手中发烫——你感到，一种前所未有的“锚定”。\n\n【获得：旧城钥匙 · 轮回锚点+1】'});
  }
  ch.push(JSON.parse(JSON.stringify(base[1])));
  if(tier>=2) ch.push(JSON.parse(JSON.stringify(base[2])));
  n.choices=ch;
}

/* ===== 第二十一轮：死亡结算正向化 ===== */
function showDeathSettlement(){
  S._legacyMood = (S._legacyMood||0) + (S._mood||0);
  const first = !S._diedBefore; S._diedBefore = true;
  if(first){ S.fate=(S.fate||0)+1; }
  const gGain = Math.max(0,(S.gold||0)-(S._runGold0||0));
  const eGain = Math.max(0,(S.echoes||0)-(S._runEcho0||0));
  const newT = (S.tagBag||[]).length;
  const newW = (S.worldsCleared||[]).length;
  const where = S.nodeId==='combat' ? '战斗中' : (S._returnNode? locLabel(S._returnNode) : '回响之城');
  S.nodeId='death';
  updateHUD();
  const v=$('view-scene');
  const reward = first
    ? '<b class="hlc">首次轮回奖励：命运点 +1</b> —— 命运记住了你的名字，下一把，起点更高。'
    : '本轮回继承命运点：'+(4+Math.floor(S.echoes/2))+'（随回响碎片增长）';
  v.innerHTML = `<div class="panel">
    <div class="scene-chap">轮回 · 第 ${S.run} 周目 · 落幕</div>
    <div class="scene-title">死亡不是终点，是蓄力</div>
    <div class="scene-tagline">你倒在回响之中——但这一周目的成长，将随你进入下一次轮回。</div>
    <div class="story">【本轮收获结算】\n\n本局推进：${where}\n本局获得金币：+${gGain}（全部永久继承，死亡也不掉）\n本局回响碎片：+${eGain}（永久累积）\n已解锁：词条 ×${newT} · 世界 ×${newW} · 结局 ${S.finishedEndings.length}/4\n\n${reward}\n\n越轮回，越强大。你的每一分积累，都在为下一次轮回铺路——出发吧，旅者。</div>
    <div class="choices">
      <div class="choice" id="ds-restart"><span class="c-tag">【轮回再启】</span>带着全部积累，开始下一次冒险<span class="c-desc">金币 / 回响碎片 / 词条 / 成就全部保留</span></div>
      <div class="choice" id="ds-save"><span class="c-tag">【保存退出】</span>保存进度，下次继续<span class="c-desc">进度已自动存档，可随时恢复</span></div>
    </div>
  </div>`;
  showView('scene');
  $('view').scrollTop=0;
  autoSave();
  $('ds-restart').onclick=()=>renderTitle();
  $('ds-save').onclick=()=>renderTitle();
}
const NODE_ARRIVAL = {
  'c2_gate_win': ()=>{ S.flag.gate_defeated=true; },
  'c1_ghost_peace': ()=>{ S.flag.old_key=true; npcTouch('linwan',10,5); const _n=NODES['c1_ghost_peace']; if(_n){ if(_n._baseText===undefined) _n._baseText=_n.text; _n.text=_n._baseText+'\n\n{mono}你心里对她少了几分戒备。原来她，也只是个等不到人的可怜人。{/mono}'; } codexAdd('lw_key'); },
  'c1_ghost_give': ()=>{ S.flag.old_key=true; npcTouch('linwan',20,10); const _n=NODES['c1_ghost_give']; if(_n){ if(_n._baseText===undefined) _n._baseText=_n.text; _n.text=_n._baseText+'\n\n{mono}你想帮一个人，哪怕她只是一串记忆。{/mono}'; } codexAdd('lw_key'); codexAdd('lw_give'); },
  'c1_e1a': ()=>patchCorner(),
  'c1_ghost_peace_crit': ()=>{ S.flag.old_key=true; npcTouch('linwan',15,8); codexAdd('lw_key'); codexAdd('lw_name'); },
  'c1_ghost_give_crit': ()=>{ S.flag.old_key=true; npcTouch('linwan',25,12); codexAdd('lw_key'); codexAdd('lw_give'); },
  'c1_ghost_aggro': ()=>{ npcTouch('linwan',2,3); const _n=NODES['c1_ghost_aggro']; if(_n){ if(_n._baseText===undefined) _n._baseText=_n.text; _n.text=_n._baseText+'\n\n{mono}这次没把握好。下次，也许该换个方式。{/mono}'; } codexAdd('lw_wait'); },
  'c1_ghost_aggro_fumb': ()=>{ npcTouch('linwan',-8,4); codexAdd('lw_fear'); },
  'c1_ghost_kill': ()=>npcTouch('linwan',-15,5),
  'c1_merchant_crystal': ()=>{ S.flag.mystery_key=true; codexAdd('mc_secret'); },
  'c2_faction_none': ()=>{ S.flag.mystery_key=true; },
  'c2_save_gm': ()=>{ S.flag.gm=true; recruitTeammate('maomao'); codexAdd('cat_city'); },
  'c2_save_gm_force': ()=>{ S.flag.gm=true; recruitTeammate('maomao'); codexAdd('cat_city'); },
  'c2_watch': ()=>{ S.flag.gm=true; recruitTeammate('maomao'); codexAdd('cat_city'); },
  'c1_merchant_friend': ()=>{ if(S.shards<3) S.shards++; codexAdd('mc_remember'); },
  'c1_intro': ()=>{ const r=S.run||1; const n=NODES['c1_intro']; if(!n) return; if(r>=2) codexAdd('ct_cycle');
    if(!n._introBase){ n._introBase=n.text; }
    let mono='';
    if(r>=10) mono='\n\n{mono}又是锈红色的天。第'+r+'次醒来，连霓虹闪烁的频率你都背得下来。这一次，要不要改个结局？{/mono}\n\n';
    else if(r>=5) mono='\n\n{mono}你认得这条街。不是这一世的记忆——是更久、更远的地方，沉淀下来的本能。{/mono}\n\n';
    else if(r>=2) mono='\n\n{mono}我……是不是来过这里？{/mono}\n\n';
    n.text=mono+(n._introBase||'');
  },
  'c2_log_read': ()=>{ if(S.shards<3) S.shards++; },
  'c2_final_hint': ()=>{ if(S.shards<3) S.shards++; }
};

function renderScene(n){
  const v = $('view-scene');
  S._curNode=n.id;
  if(!S._seenNodes) S._seenNodes=[];
  const _wasSeen = S._seenNodes.includes(n.id);
  if(!_wasSeen) S._seenNodes.push(n.id);
  const _fold = _wasSeen && (n.choices||[]).length>0;
  const _storyHtml = _fold
    ? `<div class="story-fold">📖 这段剧情你看过了，已折叠<span class="c-desc">多周目自动折叠已读剧情，只看选择</span><button class="cact" data-action="unfoldScene">展开剧情</button></div>`
    : `<div class="story">${fillText(n.text)}</div>`;
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">${esc(n.chap||'')}</div>
      <div class="scene-title">${esc(n.title||'')}</div>
      <div class="scene-tagline">${esc((n.tagline||'').replace('{run}',S.run))}</div>
      ${S._pendingTransit? `<div class="scene-transit">${esc(S._pendingTransit)}</div>`:''}
      <div class="dice-log" id="dice-log"></div>
      ${_storyHtml}
      ${wxFlavor(n.id)}
      <div class="choices" id="scene-choices"></div>
    </div>`;
  if(S._pendingDice){ const dl0 = $('dice-log'); if(dl0){ dl0.innerHTML=S._pendingDice; dl0.classList.add('show'); } S._pendingDice=null; }
  S._pendingTransit = null;
  const box = $('scene-choices');
  const choices = filterChoices(n.choices);
  choices.forEach((c,idx)=>{
    const b = document.createElement('div');
    let _risk='';
    if(c.kind==='check' && c.dc>=65) _risk=' choice-warn';
    else if(c.tag==='安抚'||c.tag==='共情'||c.tag==='救人'||c.tag==='对话'||c.tag==='温柔') _risk=' choice-warm';
    b.className='choice'+((c.hidden && !(S._revealed||{})[S.nodeId])?' hidden-mystery':'')+_risk;
    let tag = c.tag? `<span class="c-tag">${c.kind==='check'&&c.dc>=65?'⚠ ':''}【${esc(c.tag)}】</span>`:'';
    let desc = c.desc? `<div class="c-desc">${esc(c.desc)}</div>`:'';
    if(c.kind==='check' && !/难度/.test(desc)){ desc += `<div class="c-desc">难度：${dcWord(c.dc||50)}</div>`; }
    if(c.kind==='check'){ const _rate = checkSuccessRate(c.stat||'per', c.dc||50); desc += `<div class="c-desc">成功率 <span class="rate">${_rate}%</span></div>`; }
    b.innerHTML = `${tag}${esc(c.text)}${desc}`;
    b.onclick = ()=>resolveChoice(c);
    box.appendChild(b);
  });
  if(S._rerollPending){
    S._rerollPending=false;
    if(S._lastCheck && S.fate>0){
      const ck = S._lastCheck;
      const p = fatePrice();
      const rb = document.createElement('div');
      rb.className='choice';
      rb.innerHTML = `<span class="c-tag">【命运·回溯】</span>${p} 命运点，重掷一次<span class="c-desc">同一判定连续重掷递增：1→2→4→8 · 你的命运点：${S.fate}</span>`;
      rb.onclick = ()=>{
        if(S.fate < p){ toastBanner('命运点不足','命运点不够支付这次重掷','#ff9c8c'); return; }
        S.fate -= p; updateHUD();
        doFateReroll(ck,'back',(res2)=>{
          const t2 = res2.crit ? (ck.succCrit||ck.succ) : res2.success ? ck.succ : res2.fumb ? (ck.failFumb||ck.fail) : ck.fail;
          S._rerollPending = (!res2.success) && S.fate>0;
          gotoNode(t2);
        });
      };
      box.appendChild(rb);
      if(S.fate >= p*2){
        const gb = document.createElement('div');
        gb.className='choice gamble-choice';
        gb.innerHTML = `<span class="c-tag">【逆命·赌徒】</span>${p*2} 命运点 · 30% 天胡大成功 · 掷后必接受<span class="c-desc">破釜沉舟，高风险高回报</span>`;
        gb.onclick = ()=>{
          S.fate -= p*2; updateHUD();
          doFateReroll(ck,'gamble',(res2)=>{
            const t2 = res2.crit ? (ck.succCrit||ck.succ) : res2.success ? ck.succ : res2.fumb ? (ck.failFumb||ck.fail) : ck.fail;
            gotoNode(t2);
          });
        };
        box.appendChild(gb);
      }
    }
  }
  showView('scene');
  $('view').scrollTop = 0; window.scrollTo({top:0});
}
function dcWord(dc){
  if(dc<=20) return '轻而易举，闭着眼都能成';
  if(dc<=35) return '略有难度，小心点就好';
  if(dc<=50) return '五五开，看运气';
  if(dc<=65) return '相当困难，需要全力以赴';
  if(dc<=80) return '九死一生，几乎不可能';
  return '近乎不可能，除非命运垂青';
}
function filterChoices(choices){
  return (choices||[]).filter(c=>{
    if(c.need==='old_key' && !S.flag.old_key) return false;
    if(c.need==='gm' && !S.flag.gm) return false;
    if(c.need==='terminal' && !S.flag.touched_terminal) return false;
    if(c.need==='mystery' && !S.flag.mystery_key && !(S._revealed||{})[S.nodeId]) return false;
    if(c.need && typeof c.need==='object'){
      if(c.need.stat!==undefined && statValue(c.need.stat) < (c.need.min||0)) return false;
      if(c.need.shards!==undefined && (S.shards||0) < c.need.shards) return false;
      if(c.need.run!==undefined && (S.run||1) < c.need.run) return false;
      if(c.need.worlds!==undefined && (S.worldsCleared||[]).length < c.need.worlds) return false;
      if(c.need.gold!==undefined && (S.gold||0) < c.need.gold) return false;
      if(c.need.item!==undefined && !(S.items||[]).includes(c.need.item)) return false;
      if(c.need.tag!==undefined && !hasTagFx(c.need.tag)) return false;
      if(c.need.talent!==undefined && !(S.talents||[]).includes(c.need.talent)) return false;
    }
    return true;
  });
}

/* ---------- 选项结算 ---------- */
function resolveChoice(c){
  const dl=$('dice-log');
  if(c.kind==='next'){ gotoNode(c.goto); return; }
  if(c.kind==='effect'){
    try{ if(c.apply) c.apply(S); }catch(e){}
    if(c.addNote){ const n=NODES[S.nodeId]; if(n){ n._note=c.addNote; } }
    if(c.goto && c.goto!=='__stay__') gotoNode(c.goto);
    return;
  }
  if(c.kind==='check'){
    const res = runCheck(c.stat, c.dc, c.tag||'判定');
    diceLog(res);
    if(res.crit) diceEaster('crit'); else if(res.fumb) diceEaster('fumb'); else { S._critStreak=0; S._fumbStreak=0; }
    // 记录判定上下文（供剧情下方【命运】重掷使用）
    S._lastCheck = {stat:c.stat, dc:c.dc, label:c.tag||'判定', succ:c.succ, fail:c.fail, succCrit:c.succCrit||c.succ, failFumb:c.failFumb||c.fail};
    // 四档剧情路由：大成功/普通成功/普通失败/大失败
    let target;
    if(res.crit) target = c.succCrit || c.succ;
    else if(res.success) target = c.succ;
    else if(res.fumb) target = c.failFumb || c.fail;
    else target = c.fail;
    // 失败且有命运点 → 在剧情下方提供重掷（不再挡在剧情前）；新判定重置重掷递增计数
    S._rerollCount = 0;
    S._rerollPending = (!res.success) && S.fate>0;
    gotoNode(target);
    return;
  }
  if(c.kind==='combat'){ startCombat(c.enemy, c.win, c.lose); return; }
  if(c.kind==='ending'){ goEnding(c.ending); return; }
}

/* ===== 第二十二轮：重掷趣味化（双模式 / 递增 / 仪式感 / 彩蛋） ===== */
function fatePrice(){
  const rc = S._rerollCount||0;
  return Math.min(8, Math.pow(2, Math.min(rc,3)));   // 同一判定连续重掷：1 → 2 → 4 → 8
}
function doFateReroll(ck, mode, onDone){
  S._rerollCount = (S._rerollCount||0)+1;
  S._rerolls=(S._rerolls||0)+1; S._rerollsThisRun=(S._rerollsThisRun||0)+1;   // 第三十一轮：累计重掷计数（命运拨弄者/顺天而行）
  let res2;
  if(mode==='gamble' && _rngNext()<0.3){
    // 逆命·天胡：30% 强制大成功
    const _c = Math.max(1, critRange());
    res2 = {stat:ck.stat, dc:ck.dc, label:ck.label, roll:_c, mod:0, total:999, crit:true, fumb:false, success:true, rerolled:false, gamble:true};
  } else {
    res2 = runCheck(ck.stat, ck.dc, ck.label);
    if(mode==='gamble') res2.gamble = true;
  }
  diceLog(res2);
  // 连锁彩蛋：连续 2 次重掷大成功 → 命运垂青
  if(res2.crit){ S._critStreak=(S._critStreak||0)+1; } else S._critStreak=0;
  if(res2.crit && (S._critStreak||0)>=2){
    S._critStreak=0;
    S.echoes=(S.echoes||0)+1; updateHUD();
    toastBanner('命运垂青','连续两次重掷大成功，回响碎片 +1','#ffd27a');
  }
  // 连锁彩蛋：连续 3 次重掷失败 → 非酋的慰藉（下次判定必大成功）
  if(!res2.success && mode!=='gamble'){
    S._badStreak=(S._badStreak||0)+1;
    if(S._badStreak>=3){ S._badStreak=0; S._consolation=true; toastBanner('非酋的慰藉','命运拉了你一把，下次判定必定大成功','#7fd0ff'); }
  } else S._badStreak=0;
  onDone(res2);
}
function renderCheckFailWithReroll(res, c){
  const v=$('view-scene');
  const panel = v.querySelector('.panel');
  const bar = document.createElement('div');
  bar.className='choices'; bar.style.marginTop='10px';
  const p = fatePrice();
  bar.innerHTML = `
    <div class="choice" id="reroll-btn"><span class="c-tag">【命运·回溯】</span>${p} 命运点，重掷一次<span class="c-desc">连续重掷递增：1→2→4→8 · 命运点：${S.fate}</span></div>
    <div class="choice gamble-choice" id="gamble-btn"><span class="c-tag">【逆命·赌徒】</span>${p*2} 命运点 · 30% 天胡大成功 · 掷后必接受<span class="c-desc">破釜沉舟</span></div>
    <div class="choice" id="accept-btn">接受这个结果，继续前行</div>`;
  panel.appendChild(bar);
  $('reroll-btn').onclick=()=>{
    if(S.fate < p){ toastBanner('命运点不足','命运点不够支付这次重掷','#ff9c8c'); return; }
    S.fate -= p; updateHUD();
    doFateReroll(c,'back',(res2)=>{
      bar.remove();
      const target = res2.success ? c.succ : c.fail;
      setTimeout(()=>gotoNode(target), 650);
    });
  };
  $('gamble-btn').onclick=()=>{
    S.fate -= p*2; updateHUD();
    doFateReroll(c,'gamble',(res2)=>{
      bar.remove();
      const target = res2.success ? c.succ : c.fail;
      setTimeout(()=>gotoNode(target), 650);
    });
  };
  $('accept-btn').onclick=()=>{
    const target = c.fail;
    setTimeout(()=>gotoNode(target), 250);
  };
}
