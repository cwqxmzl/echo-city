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