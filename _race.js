// 回响之城 · 异步竞态回归（race）
//
// 与 _smoke.js 的区别：冒烟把 setTimeout 换成同步执行，因此**测不到**
// 「回调被安排后、真正触发前状态被清空/替换」这类竞态。本脚本保留真实定时器，
// 专门验证「迟到的回调不应解引用已清空的单例，也不应把副作用写进已被替换的状态」。
//
// 已覆盖（10 个场景）：
//   1) 搜打撤遭遇战胜利 → 900ms 后回到探索界面；期间 OP 被清空不应报错
//   2) 主动撤离 → 700ms 后结算；期间 OP 被清空不应报错
//   3) 强制撤离 → 700ms 后结算；期间 OP 被清空不应报错
//   4) 敌人先手 → 700ms 敌方回合被安排后战斗被清空：不应报错
//      （该路径在 60-battle.js:156 与 combatEnemyTurn 入口有双重守卫，属「已安全」路径）
//   5) 敌人先手 → 700ms 敌方回合被安排后战斗被新战斗替换：迟到的敌方回合不得跑进新战斗
//   6) 搜打撤胜利 → 900ms 回探索被安排后 OP 被下一次探索替换：旧回调不得串台改新探索
//   7) 非 op 战斗胜利 → 900ms 剧情跳转被安排后状态被重置：不得把玩家拽回旧剧情节点
//   8) 非 op 战斗胜利 → 900ms 过渡期内打开角色面板：关闭面板后必须到达胜利节点，且只跳一次
//   9) 天赋选择 → 500ms 跳职业选择的定时器窗口内连点两张天赋卡：只应应用最后一次
//  10) 职业选择 → 450ms 跳枢纽的定时器窗口内连点两张职业卡：只应入世一次
//
// 定时器站点逐条评估（全仓 22 处 setTimeout/setInterval，2026-12 扫描）：
//   - 72-ai-mode.js / 73-survival.js：全文**没有任何** setTimeout/setInterval
//     （AI 叙事走 async fetch、生存是同步回合），不存在可测的定时器竞态；
//     这两个模式与所有模式共用的入口视图跳转定时器已由场景 8)/9) 覆盖。
//   - 50-story.js:531/539/544（650/250ms 后才 gotoNode）位于 renderCheckFailWithReroll()，
//     全仓没有任何调用方（死代码），不是真实可达路径，故不为它加守卫。
//   - 30-core.js:141/144/198、20-data-meta.js:282/392、40-progress.js:75、50-story.js:34/198
//     的提示条定时器整体被 try/catch 包裹，只碰自身 DOM/纯提示，无可解引用的单例。
//   - 60-battle.js:498 自动战斗 setInterval 由 combatAutoStop() 在胜利/失败/撤离路径清理，
//     combatAutoStep 另有 !CB 兜底；不属于「迟到回调」类竞态。
//
// 运行：node _race.js

'use strict';
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let pass = 0;
let fail = 0;

async function makePage() {
  const errors = [];
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    url: 'http://localhost/',
    beforeParse(w) { w.scrollTo = () => {}; w.alert = () => {}; },
  });
  const w = dom.window;
  w.addEventListener('error', (e) => errors.push(((e.error && e.error.message) || e.message)));
  await sleep(450);
  const ev = (expr) => { try { return w.eval(expr); } catch (e) { errors.push('EVAL: ' + e.message); return null; } };
  return { w, d: w.document, ev, errors };
}

function check(name, cond, detail) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (detail ? ' -> ' + detail : '')); }
}

// setup(ev, w, d) 返回 false 表示前置条件不成立；
// verify(ev, w, d) 返回 true 表示通过，返回字符串表示失败原因（省略时只断言「无运行时错误」）。
async function scenario(name, setup, waitMs, verify) {
  const { w, d, ev, errors } = await makePage();
  try {
    ev('setRandSeed(20260910); boot(); newRun(); applyClass("sword"); startOperation("sky");');
    await sleep(120);
    const started = setup(ev, w, d);
    if (!started) { check(name, false, '场景前置条件不成立'); return; }
    await sleep(waitMs);
    let ok = errors.length === 0;
    let detail = errors.slice(0, 2).join(' | ');
    if (ok && verify) {
      try {
        const r = verify(ev, w, d);
        if (r !== true) { ok = false; detail = typeof r === 'string' ? r : '断言失败'; }
      } catch (e) { ok = false; detail = 'VERIFY: ' + e.message; }
    }
    check(name, ok, detail);
  } finally {
    try { w.close(); } catch (e) { /* ignore */ }
  }
}

(async () => {
  console.log('回响之城 异步竞态回归（race）');

  console.log('\n== 1. 搜打撤胜利回调 ==');
  await scenario('OP 清空后迟到回调不报错', (ev) => {
    ev('opCombat(true);');
    if (!ev('!!(CB && CB.opMode)')) return false;
    ev('CB.hp = 0; combatVictory(); OP = null;'); // 安排 900ms 回调后立刻清空 OP
    return true;
  }, 1400);

  await scenario('OP 被下一次探索替换后，旧胜利回调不串台', (ev) => {
    if (!ev('opCombat(true); !!(CB && CB.opMode)')) return false;
    ev('CB.hp = 0; combatVictory();'); // 安排 900ms 回探索
    ev('startOperation("wuxia"); OP.phase="withdrawing"; renderOperation();'); // 900ms 内 OP 已被替换
    return ev('!!OP && OP.world.id==="wuxia"');
  }, 1400, (ev) => {
    if (ev('OP && OP.world.id') !== 'wuxia') return '新探索丢失';
    if (ev('OP.phase') !== 'withdrawing') return '旧胜利回调把新探索的阶段改成了 ' + ev('OP.phase');
    if (ev('OP.log.some(l=>String(l).includes("击败了"))')) return '旧战斗的日志被写进了新探索';
    return true;
  });

  console.log('\n== 2. 主动撤离结算 ==');
  await scenario('OP 清空后撤离回调不报错', (ev) => {
    if (!ev('!!OP')) return false;
    ev('opWithdraw(); OP = null;'); // 安排 700ms 回调后立刻清空 OP
    return true;
  }, 1100);

  console.log('\n== 3. 强制撤离结算 ==');
  await scenario('OP 清空后强制撤离回调不报错', (ev) => {
    if (!ev('!!OP')) return false;
    ev('opForceWithdraw(); OP = null;');
    return true;
  }, 1100);

  console.log('\n== 4. 敌人先手回调 ==');
  await scenario('先手回调安排后战斗被清空，不报错（既有双重守卫）', (ev) => {
    // 敏捷 -999 确保这场战斗必定安排 700ms 的敌人先手回调
    return ev('S.stats.agi=-999; S.party=[]; startCombat("ghost","c1_ghost_kill","death"); CB=null; true');
  }, 900);

  await scenario('先手回调安排后战斗被新战斗替换，不得跑进新战斗', (ev) => {
    if (!ev('S.stats.agi=-999; S.party=[]; startCombat("ghost","c1_ghost_kill","death"); !!CB')) return false;
    // 回调到期前换成另一场战斗（敏捷拉高，新战斗自己不会安排先手）
    ev('S.stats.agi=999; startCombat("w_sky", null, "death", {});');
    return ev('!!CB && CB.id==="w_sky"');
  }, 1000, (ev) => {
    const id = ev('CB && CB.id');
    if (id !== 'w_sky') return '新战斗丢失：CB.id=' + id;
    const logLen = ev('CB._log ? CB._log.length : 0');
    if (logLen > 0) return '旧战斗的迟到来回在新战斗里跑了一次敌方回合（日志 ' + logLen + ' 条）';
    return true;
  });

  console.log('\n== 5. 战斗胜利后的剧情跳转 ==');
  await scenario('胜利后 900ms 剧情跳转期间状态被重置，不得把玩家拽回旧剧情', (ev) => {
    if (!ev('S.stats.agi=999; S.party=[]; OP=null; startCombat("ghost","c1_ghost_kill","death"); !!CB')) return false;
    ev('CB.hp = 0; combatVictory();'); // 安排 900ms 后 gotoNode("c1_ghost_kill")
    ev('newRun(); renderTitle();');    // 900ms 内状态被重置（回到标题）
    return ev('S.nodeId===null');
  }, 1300, (ev) => {
    if (ev('S.nodeId') === 'c1_ghost_kill') return '迟到的剧情跳转把已重置的状态拽回了旧战斗胜利节点';
    return true;
  });

  console.log('\n== 6. 战斗胜利后的剧情跳转（角色面板打断） ==');
  await scenario('胜利 900ms 过渡期打开角色面板，关闭后仍到达胜利节点且只跳一次', (ev) => {
    // 用带 NODE_ARRIVAL 的胜利节点：既能断言最终 nodeId，也能统计跳转次数（只跳一次）。
    // 旧实现 900ms 时发现 nodeId 已变成 'char' 就直接 return，winNode 被永久丢弃（主线中断）。
    return ev(`(function(){
      S.stats.agi=999; S.party=[]; OP=null;
      window.__winJumps = 0;
      var _orig = NODE_ARRIVAL['c2_gate_win'];
      NODE_ARRIVAL['c2_gate_win'] = function(){ window.__winJumps++; return _orig.apply(this, arguments); };
      startCombat('ghost','c2_gate_win','death');
      if(!CB) return false;
      CB.hp = 0; combatVictory();   // CB=null，安排 900ms 后跳 c2_gate_win
      renderChar();                 // 立刻打开角色面板：S.nodeId 被改成 'char'
      return S.nodeId==='char';
    })()`);
  }, 1400, (ev) => {
    if (ev('S.nodeId') !== 'char') return '过渡期内角色面板被意外切走：' + ev('S.nodeId');
    if (ev('S._pendingWinNode') !== 'c2_gate_win') return '900ms 过渡期内待跳胜利节点被丢弃（winNode 永久丢失）';
    ev('closeChar();');
    if (ev('S.nodeId') !== 'c2_gate_win') return '关闭角色面板后未到达胜利节点：' + ev('S.nodeId');
    if (ev('window.__winJumps') !== 1) return '胜利节点跳转次数为 ' + ev('window.__winJumps') + '（应为 1，且只跳一次）';
    return true;
  });

  console.log('\n== 7. 天赋 / 职业选择的视图跳转定时器 ==');
  await scenario('天赋选择连点两张卡，只应用最后一次选择', (ev, w, d) => {
    ev('renderTalentSelect();');
    const cards = d.querySelectorAll('#talent-cards .tcard');
    if (cards.length < 2) return false;
    cards[0].click();
    cards[1].click();
    return true;
  }, 900, (ev) => {
    const n = ev('S.talents.length');
    if (n !== 1) return '连点两张卡后应用了 ' + n + ' 个天赋（应为 1）';
    if (ev('S.talents[0] !== S._picked.id')) return '应用的并不是最后一次点选的天赋';
    return true;
  });

  await scenario('职业选择连点两张卡，只入世一次', (ev, w, d) => {
    ev('renderClassSelect(); S.gold=1000;');
    const cards = d.querySelectorAll('#class-cards .ccard:not(.cc-add)');
    if (cards.length < 2) return false;
    cards[0].click();
    cards[1].click();
    return true;
  }, 850, (ev) => {
    // applyClass 每次 +20 金：连点两张若都生效会变成 +40
    if (ev('S.gold') !== 1020) return '连点两张职业卡后金币为 ' + ev('S.gold') + '（应为 1020，说明入世了不止一次）';
    if (ev('S.cls !== S._classPick')) return '最终入世的职业不是最后一次点选的';
    return true;
  });

  console.log('\n----------------------------------------');
  console.log('通过', pass, '项，失败', fail, '项');
  if (fail > 0) process.exit(1);
  console.log('全部通过 ✓');
  process.exit(0);
})().catch((e) => {
  console.error('竞态回归异常：', e);
  process.exit(1);
});