/* ---------- 战斗 ---------- */
let CB=null;
/* ---------- 星铁式队友战斗（队友像主角一样：独立HP/能量/战技/终结技） ---------- */
function initTeam(){
  CB.team = [{id:'player', name:'你', kind:'player', hp:S.hp, maxHp:S.maxHp, en:0, down:false}];
  S.party.forEach(pid=>{
    const m = teammateById(pid); if(!m) return;
    const hp = Math.max(20, Math.round(S.maxHp * ((ALLY_COMBAT[pid]||{}).hp||0.6)));
    CB.team.push({id:pid, name:m.name, kind:'ally', hp:hp, maxHp:hp, en:0, down:false});
  });
}
function teamMember(id){ return CB && CB.team ? CB.team.find(t=>t.id===id) : null; }
function aliveAllies(){ return CB && CB.team ? CB.team.filter(t=>t.kind==='ally' && !t.down) : []; }
function teamEn(id, v){ const t=teamMember(id); if(t){ t.en=Math.max(0,Math.min(100,t.en+v)); } }
function allyCombatConf(id){ return ALLY_COMBAT[id] || {hp:.6, skill:{name:'协击',desc:''}, ult:{name:'协力',desc:''}}; }
function allyTakeDamage(id, dmg){
  const t = teamMember(id);
  if(!t || t.kind!=='ally' || t.down) return;
  t.hp -= dmg;
  teamEn(id, 10); // 星铁式：受击回能
  combatLog(`${t.name}受到 <b>${dmg}</b> 点伤害！（${Math.max(0,t.hp)}/${t.maxHp}）`, 'en');
  if(t.hp<=0){
    t.hp=0; t.down=true;
    // 撤销持续性的 flag 型开场被动（灵子/无名/凝光）
    if(t.id==='lingzi'){ S.flag._allyDoubleMp=false; }
    if(t.id==='wuming'){ S.flag._allyMit=0; }
    if(t.id==='ningguang'){ S.flag._allyGold=0; }
    combatLog(`—— ${t.name}倒下了！其被动支援暂时失效。`, 'crit');
  }
  updateHUD();
}
function pickEnemyTarget(){
  const allies = aliveAllies();
  if(!allies.length) return 'player';
  if(S.talents.includes('warder') || CB.buff.taunt) return 'player';
  const roll = rand(100);
  const playerW = 50 + allies.length*3; // 主角承伤 56%-62%，队友分担其余
  if(roll < playerW) return 'player';
  return allies[rand(allies.length)].id;
}
/* 队友战技 / 终结技（星铁式：必中，终结技更强） */
function combatAllySkill(allyId, kind, fromAI){
  if(!CB) return;
  const t = teamMember(allyId);
  if(!t || t.kind!=='ally' || t.down) return;
  const conf = allyCombatConf(allyId);
  const sk = kind==='ult' ? conf.ult : conf.skill;
  if(!sk || !sk.name) return;
  if(kind==='ult' && t.en<100){ combatLog(`${t.name}的终结技能量不足！`, 'fumb'); return; }
  if(kind==='skill' && t.en<30){ combatLog(`${t.name}的战技能量不足！`, 'fumb'); return; }
  if(!fromAI && CB.auto) combatAutoStop(); // 玩家手动操作接管
  CB.turn++;
  t.en -= kind==='ult'?100:30;
  const nm = t.name;
  const deal = (crit)=>{ if(CB.hp<=0) return 0; let d=0; if(crit){ d=Math.max(1,Math.round(raw)); } return d; };
  switch(allyId){
    case 'maomao':
      if(kind==='skill'){ teamHealAll(.12); combatLog(`${nm}施展【${sk.name}】——全队回复 12% 生命。`, 'ally'); }
      else { teamHealAll(.25); reviveOneAlly(); combatLog(`${nm}施展【${sk.name}】——全队回复 25%，并复活一名倒地队友。`, 'ally'); }
      break;
    case 'lan':
      if(kind==='skill'){ healTarget('player',.20); const mv=Math.min(S.maxMp-S.mp,15); S.mp+=mv; updateHUD(); combatLog(`${nm}施展【${sk.name}】——治疗主角 20%，法力 +${mv}。`, 'ally'); }
      else { allyDmg(t, S.stats.int*2.0, true); combatLog(`${nm}施展【${sk.name}】——海渊之怒席卷敌人！`, 'ally'); }
      break;
    case 'tiebi':
      allyDmg(t, S.stats.str*(kind==='ult'?2.6:1.8), kind==='ult');
      combatLog(`${nm}施展【${sk.name}】——${kind==='ult'?'毁灭齐射！':'能量炮击！'}`, 'ally');
      break;
    case 'luolan':
      if(kind==='skill'){ allyDmg(t, S.stats.str*1.5, false); t.hp=Math.min(t.maxHp, t.hp+Math.round(t.maxHp*0.15)); combatLog(`${nm}施展【${sk.name}】——圣光斩并回复自身 15% 生命。`, 'ally'); }
      else { CB.buff.guard=Math.max(CB.buff.guard,2); teamHealAll(.15); combatLog(`${nm}施展【${sk.name}】——全队获得 2 层护盾，回复 15%。`, 'ally'); }
      break;
    case 'lingzi':
      if(kind==='skill'){ allyDmg(t, S.stats.int*1.0, false); const mv=Math.min(S.maxMp-S.mp,20); S.mp+=mv; updateHUD(); combatLog(`${nm}施展【${sk.name}】——造成伤害并恢复法力 +${mv}。`, 'ally'); }
      else { allyDmg(t, S.stats.int*2.2, true); combatLog(`${nm}施展【${sk.name}】——全知协议，必定暴击！`, 'ally'); }
      break;
    case 'wuming':
      if(kind==='skill'){ CB.buff.rage=Math.max(CB.buff.rage,2); combatLog(`${nm}施展【${sk.name}】——主角进入狂暴（暴击 +50%）。`, 'ally'); }
      else { allyDmg(t, S.stats.str*3.0, true); combatLog(`${nm}施展【${sk.name}】——故事终章，终局一击！`, 'ally'); }
      break;
    case 'ningguang':
      if(kind==='skill'){ CB.buff.guard=Math.max(CB.buff.guard,1); allyDmg(t, S.stats.int*0.8, false); combatLog(`${nm}施展【${sk.name}】——岩晶护盾 +1，并造成伤害。`, 'ally'); }
      else { allyDmg(t, S.stats.int*1.8, true); S.gold+=15; updateHUD(); combatLog(`${nm}施展【${sk.name}】——琼玑天权，金币 +15！`, 'ally'); }
      break;
    case 'venti':
      if(kind==='skill'){ CB.buff.haste=true; allyDmg(t, S.stats.int*0.9, false); combatLog(`${nm}施展【${sk.name}】——千风四起！`, 'ally'); }
      else { allyDmg(t, S.stats.int*1.6, false); const mv=Math.min(S.maxMp-S.mp,15); S.mp+=mv; updateHUD(); combatLog(`${nm}施展【${sk.name}】——风神之诗，法力 +${mv}！`, 'ally'); }
      break;
    case 'huangdi':
      if(kind==='skill'){ allyDmg(t, S.stats.str*2.0, false); combatLog(`${nm}施展【${sk.name}】——人皇一斩！`, 'ally'); }
      else { CB.buff.atkup=Math.max(CB.buff.atkup,2); teamHealAll(.15); combatLog(`${nm}施展【${sk.name}】——全队攻击力 +50%（2 回合），回复 15%。`, 'ally'); }
      break;
    default:
      allyDmg(t, S.stats.str*1.2, false); combatLog(`${nm}施展【${sk.name}】——协击！`, 'ally');
  }
  renderCombat();
  if(CB.hp<=0){ combatVictory(); return; }
  combatEnemyTurn();
}
function allyDmg(t, raw, crit){
  if(CB.hp<=0) return 0;
  let dmg = Math.max(1, Math.round(raw));
  if(CB.buff.atkup>0) dmg = Math.round(dmg*(crit?1.5:1.5)); // 战吼加成
  if(crit) dmg = Math.round(dmg*1.3);
  CB.hp -= dmg;
  combatLog(`${t.name}对${ENEMIES[CB.id].name}造成 <b>${dmg}</b> 点伤害！`, 'ally');
  updateHUD();
  return dmg;
}
function teamHealAll(ratio){
  const hv = Math.round(S.maxHp*ratio);
  S.hp = Math.min(S.maxHp, S.hp+hv);
  CB.team.forEach(t=>{ if(t.kind==='ally'&&!t.down){ t.hp=Math.min(t.maxHp, t.hp+hv); } });
  updateHUD();
}
function healTarget(id, ratio){
  if(id==='player'){ const hv=Math.round(S.maxHp*ratio); S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD(); }
  else { const t=teamMember(id); if(t){ const hv=Math.round(t.maxHp*ratio); t.hp=Math.min(t.maxHp,t.hp+hv); } }
}
function reviveOneAlly(){
  const down = CB.team.filter(t=>t.kind==='ally'&&t.down);
  if(!down.length) return false;
  const t = down[0];
  t.down=false; t.hp=Math.max(1, Math.round(t.maxHp*0.3));
  combatLog(`「系统重启」把 ${t.name} 从数据废墟中拉了回来！`, 'ally');
  return true;
}

function startCombat(enemyId, winNode, loseNode, opts){
  S._pendingWinNode = null;   // 新战斗开始：上一场胜利的待跳剧情节点作废，避免迟到回调串台
  const e = ENEMIES[enemyId];
  CB = {id:enemyId, hp:e.hp, max:e.hp, atk:e.atk, dc:e.dc, spd:e.spd,
        winNode, loseNode, turn:0, guard:false, guardUsed:false, fatalGuard:true,
        opMode:!!(opts&&opts.opMode), opBonus:(opts&&opts.opBonus)||0,
        buff:{guard:0,atkup:0,rage:0,aim:false,haste:false,taunt:false}, frozen:false,
        tough:Math.max(20,Math.round(e.hp*0.12)), _toughMax:Math.max(20,Math.round(e.hp*0.12)), _broken:false};
  S.bp=0;
  initTeam();
  S.nodeId = 'combat';
  updateHUD();
  applyAllyPassives();
  if(CB.opMode && OP && OP.world && OP.world.id==='pet' && OP._pet){
    const pd = 8 + OP.world.diff*4;
    CB.hp = Math.max(1, CB.hp - pd);
    CB.tough = Math.max(0, CB.tough - Math.round(pd/2));
    combatLog(`🐾 灵兽·雷光幼犬抢先扑出，一记雷光爪撕在守卫身上——伤害 ${pd}，韧性 -${Math.round(pd/2)}。`);
  }
  if(summonOpenStrike()>0 && CB.hp<=0){ return; }
  renderCombat();
  /* 机制：敌人 spd 参与先手判定——spd 越高越可能抢先进攻
     搜打撤模式走它自己的「被伏击先手」逻辑，不重复判定 */
  if(!CB.opMode){
    const f = roll100() + S.stats.agi;
    const need = 50 + Math.round((e.spd-10)*2.5);
    if(f < need){
      combatLog(`${e.name}身法更快，抢先进攻！`, 'en');
      // 700ms 后才跑敌方回合：期间 CB 可能被清空，也可能被另一场战斗替换；
      // 只允许「安排这次回调的那场战斗」继续，否则迟到的敌方回合会打在新战斗里。
      const _cb = CB;
      setTimeout(()=>{ if(CB===_cb) combatEnemyTurn(); }, 700);
    }
  }
}
function renderCombat(){
  const e = ENEMIES[CB.id];
  const v = $('view-combat');
  const logEntries = CB._log||['战斗开始。'];
  const buffTxt=[];
  if(CB.buff.guard>0) buffTxt.push('护盾×'+CB.buff.guard);
  if(CB.buff.atkup>0) buffTxt.push('战吼×'+CB.buff.atkup);
  if(CB.buff.rage>0) buffTxt.push('狂暴×'+CB.buff.rage);
  if(CB.buff.aim) buffTxt.push('瞄准');
  if(CB.buff.haste) buffTxt.push('疾风');
  if(CB.buff.taunt) buffTxt.push('嘲讽');
  v.innerHTML = `
    <div class="panel">
      <div class="scene-chap">战斗 · 第 ${S.run} 周目${CB.opMode?' · 箱庭探索':''}</div>
      <div class="combat-enemy">
        <div class="e-name">${esc(e.name)}</div>
        <div class="e-desc">${esc(e.desc)}</div>
        <div class="e-bar"><div class="e-fill" style="width:${CB.hp/CB.max*100}%"></div></div>
        <div class="e-toughbar"><div class="e-fill tough" style="width:${Math.max(0,CB.tough)/CB._toughMax*100}%"></div><span class="etb-lbl">韧性</span></div>
        <div style="display:flex;justify-content:space-between;font-family:var(--mono);font-size:12px;color:var(--ink-dim);margin-top:6px">
          <span>HP ${Math.max(0,CB.hp)} / ${CB.max}</span>
          <span>法力 ${Math.max(0,S.mp)} / ${S.maxMp} ｜ 回响 ${Math.floor(S.reEcho||0)}/100 ｜ BP ${S.bp}/3${buffTxt.length?' · '+buffTxt.join(' '):''}</span>
        </div>
      </div>
      ${(function(){ const al=CB.team.filter(t=>t.kind==='ally'); if(!al.length) return ''; return '<div class="ally-bar">'+al.map(t=>{ const conf=allyCombatConf(t.id); const hpp=Math.max(0,Math.round(t.hp/t.maxHp*100)); const en=t.en; return '<div class="ally-card'+(t.down?' down':'')+'">'+
        '<div class="ally-row"><span class="ally-nm">'+esc(t.name)+'</span><span class="ally-hpt">'+t.hp+'/'+t.maxHp+'</span></div>'+
        '<div class="ally-hpbar"><div class="ally-fill" style="width:'+hpp+'%"></div></div>'+
        '<div class="ally-row"><span class="ally-enlbl">能量 '+en+'/100</span></div>'+
        '<div class="ally-enbar"><div class="ally-fill en" style="width:'+en+'%"></div></div>'+
        (t.down?'<div class="ally-down">倒地 · 被动失效</div>'
          :'<div class="ally-btns"><button class="cact ally-btn" '+(en>=30?'':'disabled')+' data-action="combatAllySkill" data-args=\''+JSON.stringify([t.id,'skill'])+'\'>战技 · '+esc(conf.skill.name)+'</button><button class="cact ally-btn ult" '+(en>=100?'':'disabled')+' data-action="combatAllySkill" data-args=\''+JSON.stringify([t.id,'ult'])+'\'>终结技 · '+esc(conf.ult.name)+'</button></div>')+
      '</div>'; }).join('')+'</div>'; })()}
      <div class="speedbar" style="display:flex;align-items:center;gap:8px;margin:8px 0 2px"><span style="font-size:11px;color:var(--cyan);letter-spacing:.1em">连打速度</span><button class="cact" style="padding:4px 12px" data-action="combatSpeedToggle">'+(CB&&CB._speed?CB._speed:1)+'x</button><span style="font-size:11px;color:var(--ink-dim)">自动连打时生效 · 想亲手打随时接管</span></div>
      <div class="battle-log" id="battle-log"></div>
      <div class="skill-slot">
        <div style="font-size:12px;color:var(--cyan);letter-spacing:.15em">技能 · 携带 ${S.skills.length}/3</div>
        <div class="skill-grid" id="skill-grid"></div>
      </div>
      <div class="combat-actions" id="combat-actions"></div>
    </div>`;
  const sg=$('skill-grid');
  S.skills.forEach(sid=>{
    const sk = skillById(sid); if(!sk) return;
    const locked = S.mp < sk.mp;
    const b=document.createElement('div');
    b.className='skill-card'+(locked?' locked':'');
    b.innerHTML = `<span class="sk-name">${esc(sk.name)}</span><span class="sk-mp">◆ ${sk.mp}</span><span class="sk-desc">${esc(sk.desc)}</span>`;
    b.onclick=()=>{ if(!locked){ if(CB && CB.auto) combatAutoStop(); combatUseSkill(sid); } };
    sg.appendChild(b);
  });
  const act = $('combat-actions');
  const mk = (txt,sub,fn,cls)=>{
    const b=document.createElement('div'); b.className='cact'+(cls?' '+cls:'');
    b.innerHTML = `${txt}${sub?`<span class="ca-sub">${sub}</span>`:''}`;
    b.onclick = fn; act.appendChild(b);
  };
  const man = (fn)=>()=>{ if(CB && CB.auto) combatAutoStop(); fn(); };
  mk('攻击','力量+敏捷 · 命中'+CB.dc+' · 回蓝8', man(()=>combatPlayerAttack(false)));
  mk('重击','伤害更高 · 命中-15', man(()=>combatPlayerAttack(true)));
  mk('防御','本回合减伤50%', man(()=>combatGuard()));
  mk('蓄力','BP +1 · 本回合不攻击（最高3）', man(()=>combatCharge()));
  if((S.reEcho||0)>=100) mk('⚡终结技', ULTIMATES[S.cls]?ULTIMATES[S.cls].n+' · 回响满':'', man(()=>combatUltimate()), 'ult-pulse');
  if(countItem('potion')>0) mk('回响药剂',`剩余${countItem('potion')}`, man(()=>combatItem('potion')));
  if(countItem('mpotion')>0) mk('灵气药剂',`剩余${countItem('mpotion')}`, man(()=>combatItem('mpotion')));
  if(S.fate>0) mk('命运之力',`消耗1点·必中且暴击 (${S.fate})`, man(()=>combatFate()));
  if(CB.opMode) mk('撤离','放弃战斗·尝试突围', man(()=>opWithdrawFromCombat()));
  mk('⚡ 自动', CB.auto?'自动进行中 · 点击接管':'AI代打 · 一键连打', ()=>combatAuto());
  showView('combat');
  toggleBattleHist();
}
function combatLog(html, cls){
  if(!CB._log) CB._log=[];
  CB._log.push(`<span class="${cls}">${html}</span>`);
  // 长战斗无上限会让数组与历史面板渲染线性膨胀：只留最近 BATTLE_LOG_LIMIT 条，裁掉的数量记进 _logDropped
  if(CB._log.length > BATTLE_LOG_LIMIT){
    const over = CB._log.length - BATTLE_LOG_LIMIT;
    CB._log.splice(0, over);
    CB._logDropped = (CB._logDropped||0) + over;
  }
  const el = $('battle-log'); if(el) toggleBattleHist();
}
function combatPlayerAttack(heavy){
  if(!CB) return;
  CB.turn++;
  if(summonAssistTurn()>0 && CB.hp<=0){ return; }
  // 斩杀天赋
  if(S.talents.includes('feast') && CB.hp <= CB.max*0.30){
    combatLog(`「致命盛宴」发动！对低血量目标执行斩杀！`, 'crit');
    CB.hp=0; combatVictory(); return;
  }
  const fateForce = S.flag._fateForce || false;
  let roll = roll100();
  let crit = roll<=critRange();
  if(S.talents.includes('blink') && CB.turn===1){ crit = true; }
  if(fateForce){ crit=true; roll=100; S.flag._fateForce=false; }
  if(CB.buff.aim){ CB.buff.aim=false; }
  const mod = combatBonus();
  const total = roll + mod;
  let need = CB.dc + (heavy?15:0) - (CB.opBonus||0) - zoneHitMod();
  if(CB.buff.haste) need -= 20;
  if(CB.buff.aim===false && total<need && false){} // no-op
  const hit = crit || total>=need || (CB.buff.aim===false && roll>=0 && roll===100);
  combatLog(`你${heavy?'运足气力，把全身的重量都压进这一记重击':'抢步上前，刃光如虹，直取要害'}——<small>【1d100 = ${roll} ${mod>0?'+'+mod:''} = ${total} ／ 命中 ${need}】</small>`, 'pl');
  if(!hit){
    combatLog(`你这一击扑了个空——${ENEMIES[CB.id].name}的残影散开，毫发无伤。<small>【未命中】</small>`, 'fumb');
    combatEnemyTurn(); return;
  }
  if(crit) combatLog(`——暴击！金色的光纹在${ENEMIES[CB.id].name}身上炸裂，连空气都被灼得发烫！`, 'crit');
  let dmg = S.stats.str*2 + rint(2,10);
  if(heavy) dmg = Math.round(dmg*2.0);
  if(CB.buff.atkup>0) dmg = Math.round(dmg*1.6);
  if(crit) dmg = Math.round(dmg*(S.talents.includes('blink')?2.0:1.6));  // 十步一杀：暴击伤害 +100%
  if(crit && tagSetActive().includes('crit')) dmg = Math.round(dmg*1.35);   // 词条流派·刀刀烈火：暴击伤害 +35%
  if(crit && setBonus().includes('wuxia')) dmg = Math.round(dmg*1.2);       // 装备套装·武侠：暴击伤害 +20%
  if(CB.buff.rage>0) dmg = Math.round(dmg*1.25);
  if(tagSetActive().includes('punch')) dmg = Math.round(dmg*1.18);   // 词条流派·破军无双：普攻 +18%
  if(S.talents.includes('eye')) dmg += 10;
  CB.hp -= dmg;
  combatLog(`${ENEMIES[CB.id].name}闷哼着被击退，数据碎屑如墨般溅开——<b>${dmg}</b> 点伤害！`, 'pl');
  if(hasTagFx('vamp')){ const hv=Math.max(1,Math.round(dmg*0.2)); S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD(); combatLog(`【词条·噬魂】你汲取了 ${hv} 点生命。`,'ok'); }
  // 普通攻击回蓝（灵子：数据洪流翻倍）
  let mpGain = S.flag._allyDoubleMp ? 24 : 12;
  if(hasBooster('mp')) mpGain += 8;  // 「修炼加速」：普攻额外回蓝
  S.mp = Math.min(S.maxMp, S.mp+mpGain); updateHUD();
  if(S.flag._allyDoubleMp && mpGain===24) combatLog('灵子将攻击数据回路化——法力 +24！','ally');
  if(CB.hp<=0){ combatVictory(); return; }
  if(afterHit(dmg, crit)) return;
  combatEnemyTurn();
}
function combatUseSkill(sid){
  if(!CB) return;
  const sk = skillById(sid); if(!sk) return;
  if(S.mp < sk.mp){ combatLog(`法力不足，无法施放「${sk.name}」（需要 ◆${sk.mp}）`, 'fumb'); return; }
  CB.turn++;
  S.mp -= sk.mp; updateHUD();
  if(sk.type==='atk'){
    let roll = roll100();
    let crit = roll<=critRange();
    if(CB.buff.aim){ CB.buff.aim=false; }
    const mod = combatBonus();
    const total = roll + mod;
    let need = CB.dc - (CB.opBonus||0);
    if(CB.buff.haste) need -= 20;
    const hit = crit || total>=need || (CB.buff.aim===false && roll>=0);
    combatLog(`你凝神施展「${sk.name}」——${sk.int?'灵光自指尖倾泻而出':'气劲沿刃脊奔涌而起'}。<small>【1d100 = ${roll} ${mod>0?'+'+mod:''} = ${total} ／ 命中 ${need}】</small>`, 'pl');
    if(!hit){ combatLog(`「${sk.name}」的势头落了空——${ENEMIES[CB.id].name}侧身让过要害，毫发无伤。<small>【未命中】</small>`, 'fumb'); combatEnemyTurn(); return; }
    if(crit) combatLog(`——法术暴击！元素灵光炸成漫天星屑，${ENEMIES[CB.id].name}的嘶吼都变了调！`, 'crit');
    const base = sk.int? S.stats.int : S.stats.str;
    const gain = (CB.buff.atkup>0?1.6:1) * (crit?1.7:1) * (CB.buff.rage>0?1.25:1) * (1 + (S.bp||0)*0.5) * (1 + Math.min(0.6, S.level*0.02));  // 等级带来成长，越战越强
    S.bp = 0; updateHUD();
    let dmg=0;
    if(sk.hits){
      let totalDmg=0;
      for(let i=0;i<sk.hits;i++){
        const h = Math.max(1, Math.round(base*sk.power*gain));
        CB.hp -= h; totalDmg += h;
      }
      dmg=totalDmg;
      combatLog(`「${sk.name}」如虹连斩 ${sk.hits} 段，刀光接连炸裂，数据碎屑漫天飞溅——共 <b>${dmg}</b> 点伤害！`, 'pl');
    } else {
      dmg = Math.max(1, Math.round(base*sk.power*gain));
      CB.hp -= dmg;
      combatLog(`「${sk.name}」贯穿了${ENEMIES[CB.id].name}的防线——<b>${dmg}</b> 点伤害！`, 'pl');
    }
    if(hasTagFx('vamp')){ const hv=Math.max(1,Math.round(dmg*0.2)); S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD(); combatLog(`【词条·噬魂】你汲取了 ${hv} 点生命。`,'ok'); }
    if(sk.lifesteal){ const hv=Math.max(1,Math.round(dmg*0.2)); S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD(); combatLog(`「${sk.name}」汲取了 ${hv} 点生命。`,'ok'); }
    if(sk.freeze && rand(100)<30){
      CB.frozen=true;
      combatLog(`${ENEMIES[CB.id].name}被【寒冰】冻结，下一回合无法行动！`, 'ok');
    }
    if(sk.steal){
      const hv=Math.round(dmg*sk.steal);
      S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD();
      combatLog(`你汲取了 <b>${hv}</b> 点生命。`, 'ok');
    }
    if(sk.rage){ CB.buff.rage=2; combatLog('「能量爆发」的余波让你进入狂暴状态！', 'ok'); }
    if(CB.hp<=0){ combatVictory(); return; }
    if(afterHit(dmg, crit)) return;
    combatEnemyTurn(); return;
  }
  if(sk.type==='heal'){
    const hv=Math.round(S.maxHp*sk.heal);
    S.hp=Math.min(S.maxHp,S.hp+hv); updateHUD();
    combatLog(`「${sk.name}」回复 <b>${hv}</b> 点生命！（${S.hp}/${S.maxHp}）`, 'pl');
    combatEnemyTurn(); return;
  }
  if(sk.type==='def'){
    CB.buff.guard=2;
    combatLog(`「${sk.name}」！接下来两回合受到伤害 -60%。`, 'pl');
    combatEnemyTurn(); return;
  }
  if(sk.type==='buff'){
    if(sk.atkup){ CB.buff.atkup=2; combatLog(`「${sk.name}」！攻击力 +50%，持续 2 回合。`, 'pl'); }
    if(sk.haste){ CB.buff.haste=true; combatLog(`「${sk.name}」！本回合先手，闪避 +30。`, 'pl'); }
    if(sk.aim){ CB.buff.aim=true; combatLog(`「${sk.name}」！下一次攻击必定命中。`, 'pl'); }
    if(sk.taunt){ CB.buff.taunt=true; combatLog(`「${sk.name}」！下回合受击伤害 -40%。`, 'pl'); }
    if(sk.rage){ CB.buff.rage=2; combatLog(`「${sk.name}」！暴击率 +50%，持续 2 回合。`, 'pl'); }
    combatEnemyTurn(); return;
  }
  combatEnemyTurn();
}
function combatGuard(){
  if(!CB) return; // 战斗结束后的残留点击窗口（见 combatFate 注释）
  CB.turn++;
  CB.buff.guard=Math.max(CB.buff.guard,1);
  combatLog(`你摆出防御姿态，本回合受到的伤害减半。`, 'pl');
  combatEnemyTurn();
}
function combatItem(itemId){
  if(!CB) return; // 战斗结束后的残留点击窗口（见 combatFate 注释）
  CB.turn++;
  const idx=S.items.indexOf(itemId);
  if(idx<0) return;
  S.items.splice(idx,1);
  const it=itemById(itemId);
  if(it.use==='heal'){ S.hp=Math.min(S.maxHp,S.hp+it.val); updateHUD(); combatLog(`你饮下${it.name}，恢复 ${it.val} 点生命！（${S.hp}/${S.maxHp}）`, 'pl'); }
  else if(it.use==='mp'){ S.mp=Math.min(S.maxMp,S.mp+it.val); updateHUD(); combatLog(`你饮下${it.name}，恢复 ${it.val} 点法力！（${S.mp}/${S.maxMp}）`, 'pl'); }
  combatEnemyTurn();
}
function combatFate(){
  // 战斗结束时 combatVictory/combatDefeat 会先置 CB=null，之后约 0.9 秒内战斗界面
  // 仍可见，此时点击动作按钮不应报错（同类函数 combatPlayerAttack 等已有此守卫）。
  if(!CB) return;
  CB.turn++;
  S.fate--; updateHUD();
  S.flag._fateForce = true;
  combatLog(`你燃尽一枚命运点，下一次攻击必定命中且暴击！`, 'crit');
  renderCombat();
  combatPlayerAttack(false);
}
function foeMove(e){
  const map={'回响幽灵':'尖啸着挥出半透明的利爪','数据腐化者':'乱码眼瞳一闪，甩出狰狞的数据锁链','归档者·K':'机械臂嗡鸣，弹出一柄数据长刀当头劈落','黑塔帮暴徒':'抡起乱码钢管直砸你的面门','黑塔帮枪手':'端起能量枪，三点连射封锁你的退路','守望者·裁决':'圣光在剑锋上凝成白焰，一剑斩落','回响之核':'无数只眼睛同时睁开，光芒如潮水向你压下','灰袍商人':'慢条斯理地掸了掸袖子，指尖却凝出一道寒光'};
  return map[e.name] || '低吼着扑了上来';
}
function swiftCounter(){
  if(!CB || !tagSetActive().includes('swift')) return;
  const p = equippedTagsList().some(t=>t.id==='afterimage') ? 0.4 : 0.3;
  if(rand(100)/100 > p) return;
  const cd = Math.max(1, Math.round(S.stats.str*0.8 + rint(1,5)));
  CB.hp -= cd;
  combatLog(`【流光幻影】残影借势反打——你抓住空隙回身一刺，${ENEMIES[CB.id].name}吃下 ${cd} 点反击伤害！`, 'crit');
  if(CB.hp<=0) combatVictory();
}
function healOnHit(dmg){
  if(!hasTagFx('regen') || !dmg || dmg<=0) return 0;
  const rg = Math.max(1, Math.round(S.maxHp * (equippedTagsList().some(t=>t.id==='vital')?0.06:0.03)));
  const before = S.hp;
  S.hp = Math.min(S.maxHp, S.hp + rg);
  if(S.hp>before) combatLog(`【词条·回春】受击的瞬间，一缕暖意自体内涌出——回复 ${S.hp-before} 点生命。`, 'ok');
  return S.hp - before;
}
function summonOpenStrike(){
  if(!CB || !tagSetActive().includes('summon')) return 0;
  const hasWraith = equippedTagsList().some(t=>t.id==='wraith');
  const sc = Math.max(1, Math.round((hasWraith? S.stats.str*1.2+6 : S.stats.str*0.7+4)));
  CB.hp -= sc;
  combatLog(`【幻灵助阵】一缕执念凝成虚影，在战斗打响的瞬间抢先出手——对 ${ENEMIES[CB.id].name} 造成 ${sc} 点伤害！`, 'crit');
  if(CB.hp<=0) combatVictory();
  return sc;
}
function summonAssistTurn(){
  if(!CB || CB.hp<=0 || !tagSetActive().includes('summon')) return 0;
  const sc2 = Math.max(1, Math.round((equippedTagsList().some(t=>t.id==='wraith')? S.stats.str*0.8+4 : S.stats.str*0.4+3)));
  CB.hp -= sc2;
  combatLog(`【幻灵助战】虚影环绕着你，对 ${ENEMIES[CB.id].name} 补上 ${sc2} 点伤害。`, 'ally');
  if(CB.hp<=0) combatVictory();
  return sc2;
}
function combatEnemyTurn(){
  if(!CB) return;
  if(CB.frozen){ CB.frozen=false; combatLog(`${ENEMIES[CB.id].name}被冻结，无法行动！`, 'ok'); endEnemyTurn(); return; }
  const e = ENEMIES[CB.id];
  let roll = roll100();
  const mod = e.atk;
  const total = roll + mod;
  let need = 50 + Math.round(S.stats.agi*0.8) + (S.talents.includes('blink')&&CB.turn<=1?8:0);
  if(hasTagFx('agile')) need += equippedTagsList().some(t=>t.id==='afterimage')?12:8;   // 词条流派·流光幻影：闪避 +8/12
  if(CB.buff.haste) need += 20;
  let hit = total>=need;
  combatLog(`${e.name}${foeMove(e)}——<small>【1d100 = ${roll} + ${mod} = ${total} ／ 闪避 ${need}】</small>`, 'en');
  if(!hit){
    combatLog(`你侧身让开——${e.name}的攻击擦着衣角掠过，掀起一片数据尘埃。<small>【闪避成功】</small>`, 'ok');
    swiftCounter();
    endEnemyTurn(); return;
  }
  const target = pickEnemyTarget();
  let dmg = e.atk + rint(1,4);
  if(target==='player'){
    dmg -= Math.round(S.stats.con*0.3);
    if(CB.buff.guard>0){ dmg = Math.round(dmg*0.4); }
    if(CB.buff.taunt){ dmg = Math.round(dmg*0.6); CB.buff.taunt=false; }
    const eb=equipBonus();
    if(eb.mit>0) dmg = Math.round(dmg*(1-eb.mit));
    if(S.flag._allyMit) dmg = Math.round(dmg*(1-S.flag._allyMit));
    if(hasTagFx('mit')) dmg = Math.round(dmg*0.8);
    if(tagSetActive().includes('guard')) dmg = Math.round(dmg*0.92);        // 词条流派·不动如山：受击 -8%
    if(setBonus().includes('fantasy')) dmg = Math.round(dmg*0.9);           // 装备套装·西幻圣武：受击 -10%
    if(hasTagFx('omni')) dmg = Math.round(dmg*0.9);
    if(hasBooster('body')){ const bh=Math.max(1,Math.round(S.maxHp*0.05)); S.hp=Math.min(S.maxHp,S.hp+bh); combatLog('【肉身成圣】金身自动回血 +'+bh+'。','ok'); }
    if(S.talents.includes('iron')) dmg = Math.round(dmg*0.6);  // 铁壁之躯：受击 -40%
    if(S.items.includes('artifacts')) dmg = Math.round(dmg*0.95);   // 「圣遗物」：神遗圣物庇护
    if(S.talents.includes('eternal')) dmg = Math.round(dmg*0.5);     // 「永恒防御 · 钢铁之躯·金」：受击 -50%
    dmg = Math.max(1, dmg);
    S.hp -= dmg;
    healOnHit(dmg);
    gainEcho(8); gainBp(1); updateHUD();
    combatLog(`${e.name}的攻势咬进你的防线，你闷哼着后退半步——<b>${dmg}</b> 点伤害！（生命 ${Math.max(0,S.hp)}/${S.maxHp}）`, 'en');
    if(S.talents.includes('eternal')){ const rb = Math.max(1, Math.round(e.atk*0.3)); CB.hp -= rb; combatLog(`【反甲·金】「永恒防御」把 ${e.name} 的攻击原样弹了回去——反弹 ${rb} 点伤害！`, 'crit'); if(CB.hp<=0){ combatVictory(); return; } }
    // 老爷爷护体
    if(S.hp<=0 && S.talents.includes('grandpa') && CB.fatalGuard){
      CB.fatalGuard=false;
      S.hp = 1;
      updateHUD();
      combatLog(`——关键时刻，一道苍老的声音在灵魂深处响起：「小子，把这条命，交给老夫！」\n老爷爷替你挡下了致命一击！（生命 1/${S.maxHp}）`, 'crit');
    }
    if(S.hp<=0 && S.talents.includes('eternal') && !CB._eternalInv && rand(100)<40){
      CB._eternalInv=true; S.hp = 1; updateHUD();
      combatLog(`——「永恒防御 · 无敌·金」：金色的光罩在你身上一闪，致命一击被 100% 挡下！（生命 1/${S.maxHp}）`, 'crit');
    }
    if(S.hp<=0){ combatDefeat(); return; }
  } else {
    dmg = Math.max(1, dmg);
    allyTakeDamage(target, dmg);
  }
  endEnemyTurn();
}
function endEnemyTurn(){
  if(!CB) return;
  if(CB.buff.guard>0) CB.buff.guard--;
  if(CB.buff.atkup>0) CB.buff.atkup--;
  if(CB.buff.rage>0) CB.buff.rage--;
  CB.buff.haste=false;
  if(S.talents.includes('eternal')){ const h=Math.max(1,Math.round(S.maxHp*0.08)); S.hp=Math.min(S.maxHp,S.hp+h); updateHUD(); combatLog(`【狂徒·金】「永恒防御」自动修复战损，生命 +${h}。`,'ok'); }
  CB.team.forEach(t=>{ if(t.kind==='ally'&&!t.down) teamEn(t.id, 8); }); // 星铁式：每轮回能
  allyPerTurn();
  renderCombat();
}
/* ---------- 自动战斗（流畅度优化：AI 代打，可随时接管） ---------- */
function combatAuto(){
  if(!CB) return;
  if(CB.auto){ combatAutoStop(); renderCombat(); return; }
  CB.auto = true;
  combatLog('—— 你切到自动挡，让技能自己飞。点「停止」或任一操作即可接管。', 'ok');
  renderCombat();
  CB._autoTimer = setInterval(combatAutoStep, Math.round(300/(CB._speed||1)));
}
function combatAutoStop(){
  if(!CB) return;
  CB.auto = false;
  if(CB._autoTimer){ clearInterval(CB._autoTimer); CB._autoTimer=null; }
}
function combatAutoStep(){
  if(!CB){ combatAutoStop(); return; }
  if(CB.hp<=0 || S.hp<=0){ combatAutoStop(); return; }
  // 0) 队友 AI（星铁式）：终结技优先，其次战技；队友倒下/能量不足则跳过
  if(CB.team){
    for(const t of CB.team){
      if(t.kind!=='ally'||t.down) continue;
      if(t.en>=100 && CB.hp>0){ combatAllySkill(t.id,'ult',true); return; }
    }
    for(const t of CB.team){
      if(t.kind!=='ally'||t.down) continue;
      if(t.en>=30 && CB.hp>0){ combatAllySkill(t.id,'skill',true); return; }
    }
  }
  // 1) 增益技能起手（瞄准/疾风/战吼/狂暴/嘲讽）
  for(const sid of S.skills){
    const sk = skillById(sid); if(!sk || sk.type!=='buff') continue;
    const want = (sk.aim && !CB.buff.aim) || (sk.haste && !CB.buff.haste) ||
                 (sk.atkup && CB.buff.atkup===0) || (sk.rage && CB.buff.rage===0) ||
                 (sk.taunt && !CB.buff.taunt);
    if(want && S.mp>=sk.mp){ combatUseSkill(sid); return; }
  }
  // 2) 生命告急 → 喝药
  if(S.hp <= Math.max(1, Math.round(S.maxHp*0.4)) && countItem('potion')>0){ combatItem('potion'); return; }
  // 3) 最高效攻击技能
  let best=null, bestScore=-1;
  for(const sid of S.skills){
    const sk = skillById(sid); if(!sk || sk.type!=='atk') continue;
    if(S.mp < sk.mp) continue;
    const base = sk.int ? S.stats.int : S.stats.str;
    const score = base*sk.power*(sk.hits||1) / sk.mp;
    if(score>bestScore){ bestScore=score; best=sid; }
  }
  if(best){ combatUseSkill(best); return; }
  // 4) 平A
  combatPlayerAttack(false);
}
/* 战斗失败结算：把数据层声明的 c.lose（战斗失败出口）真正接上。
   _validate.js 一直在校验 c.lose 的目标存在，但旧实现从不读取 loseNode，战败一律走死亡。
   约定：
   - lose === 'death'（现有全部数据）→ 沿用「轮回·小憩」死亡结算，可见行为不变；
   - lose 指向任意剧情节点 → 走该失败出口（可用于「战败被俘 / 撤退 / 分支继续」等剧情），
     不再强制死亡。
   与 combatVictory 保持一致：结束战斗先清空单例 CB，避免死亡/剧情界面停留期间旧战斗残留。 */
function combatDefeat(){
  const loseNode = (CB && CB.loseNode) || 'death';
  combatAutoStop();
  CB = null;
  if(loseNode && loseNode !== 'death'){
    gotoNode(loseNode);
    return;
  }
  renderDeath();
}
function combatVictory(){
  const e = ENEMIES[CB.id];
  combatLog(`你击败了 ${e.name}！`, 'crit');
  if(CB.opMode){
    // 箱庭探索遭遇战：胜利后返回探索界面，可继续搜或撤
    combatAutoStop();
    victoryRewards(false);
    gainXp(e.xp||0);
    updateHUD();
    CB=null;
    if(OP){
      const _op = OP; // 记下本次探索：900ms 内它可能被清空，也可能被下一次探索替换
      const w = OP.world;
      // 遭遇战胜利额外掉落
      const t = drawTreasure(w);
      let bonusTxt = grantTreasure(t, w);
      OP.collected.push(t.n);
      setTimeout(()=>{
        // 迟到的回调只允许改动同一次探索：OP 被清空会解引用 null，被替换则会串台改新探索。
        if(OP!==_op) return;
        OP.phase='explore';
        OP.log.push(`你击败了「${w.name}」的守卫，它掉落了战利品——${bonusTxt}`);
        OP.log.push('战斗结束。你仍在这片箱庭里——继续搜索，或者带着收获撤离。');
        renderOperation();
      }, 900);
      return;
    }
  }
  combatAutoStop();
  victoryRewards(true);
  gainXp(e.xp||0);
  updateHUD();
  const winNode = CB.winNode;
  CB=null;
  // 这 900ms 内玩家可能已重新开始/回到标题：离开战斗态后不应再强行跳回旧剧情节点的胜利出口。
  // 但玩家也可能在过渡期点开「角色」等面板（renderChar 会把 S.nodeId 改成 'char'），
  // 此时不能把 winNode 直接丢掉——记为待跳节点，面板关闭时由 closeChar() 补跳，
  // 玩家真正离开战斗流程（回枢纽/重开/换战斗）时再作废，保证 winNode 必达且只跳一次。
  S._pendingWinNode = winNode || null;
  setTimeout(()=>{ flushPendingWinNode(); }, 900);
}
/* 战斗胜利 900ms 过渡期内的待跳剧情节点：
   - 仍在战斗界面 → 正常跳转并清空；
   - 面板浮层（角色/图鉴/词条工作台/存档/图鉴等，会改写 S.nodeId）→ 保留，等面板关闭；
   - 已经离开战斗流程（枢纽/标题/死亡/新战斗等）→ 作废，不把玩家强行拽回旧剧情。 */
const WIN_PANEL_NODE_IDS = ['char','ach','tagws','save','codex','customclass','skillforge','booster'];
let _winNodeRetries = 0;
let _winNodeRetryTimer = null;
function flushPendingWinNode(){
  const wn = S._pendingWinNode;
  if(_winNodeRetryTimer){ clearTimeout(_winNodeRetryTimer); _winNodeRetryTimer=null; }
  if(!wn){ _winNodeRetries=0; return false; }
  if(S.nodeId==='combat'){ S._pendingWinNode=null; _winNodeRetries=0; gotoNode(wn); return true; }
  if(WIN_PANEL_NODE_IDS.indexOf(S.nodeId)>=0){
    // 面板仍开着：玩家关面板后可能回到战斗界面，隔一会儿再试（最多约 12 秒），
    // 这样「胜利后 0.9s 内点开任意面板」都能在关闭面板后补上胜利剧情节点，而不是只有角色面板。
    if(_winNodeRetries < 40){
      _winNodeRetries++;
      _winNodeRetryTimer = setTimeout(flushPendingWinNode, 300);
    } else {
      S._pendingWinNode=null; _winNodeRetries=0;
    }
    return false;
  }
  S._pendingWinNode=null; _winNodeRetries=0;
  return false;
}
function victoryRewards(withLoot){
  S._wins=(S._wins||0)+1; checkAchievements();
  const e = ENEMIES[CB.id];
  S.gold += Math.round((e.gold||0)*2.5);
  gainXp(Math.round((e.xp||0)*2.5));
  S.echoes = (S.echoes||0)+1; saveSave(); combatLog('残响凝结——回响碎片 +1（击杀奖励）','ok');
  if(hasTagFx('echo')){ S.echoes+=2; saveSave(); combatLog('【词条·回响】残响共鸣——回响碎片再 +2！','ok'); }
  if(S.flag._allyGold){ S.gold += S.flag._allyGold; combatLog('凝光的琼玑阁为你拉来一笔赏金：金币 +'+S.flag._allyGold+'。','ally'); }
  if(e.reward){ combatLog(e.reward,'ok'); S.gold+=8; }
  if(rand(100)<30){ S.fate=(S.fate||0)+1; combatLog('以战养战，气运翻涌——命运点 +1！','gold'); }
  // 天赋成长/回复
  if(S.talents.includes('growth')){
    const keys=['str','agi','int','cha','con','per'];
    const k=keys[rand(keys.length)];
    S.stats[k]++; combatLog(`「无限成长」发动！${k} +1（当前 ${S.stats[k]}）`, 'ok');
  }
  if(S.talents.includes('dragon')){ S.hp=Math.min(S.maxHp,S.hp+5); combatLog(`「龙裔血脉」龙血自愈 +5。`, 'ok'); }
  if(S.talents.includes('body')){
    S.hp=Math.min(S.maxHp,S.hp+15); combatLog(`「纯阳之体」阳气灌顶，回复 15 点生命。`, 'ok');
  }
  updateHUD();
  if(!withLoot) return;
  const gifts = [];
  if(!S.items.includes('potion') && rand(100)<75) { S.items.push('potion'); gifts.push('回响药剂'); }
  if(rand(100)<65) { S.items.push('coin'); gifts.push('命运币'); }
  if(rand(100)<25){ const _own=S.tagBag||[]; const _miss=TAG_POOL.map(t=>t.id).filter(id=>!_own.includes(id)); if(_miss.length){ const _t=_miss[rand(_miss.length)]; S.tagBag.push(_t); gifts.push(tagById(_t).n); } }
  if(gifts.length){ combatLog(`战利品：${gifts.join('、')}`, 'ok'); updateHUD(); }
}
