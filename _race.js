// 回响之城 · 异步竞态回归（race）
//
// 与 _smoke.js 的区别：冒烟把 setTimeout 换成同步执行，因此**测不到**
// 「回调被安排后、真正触发前状态被清空」这类竞态。本脚本保留真实定时器，
// 专门验证「迟到的回调不应解引用已清空的单例」。
//
// 已覆盖：
//   1) 搜打撤遭遇战胜利 → 900ms 后回到探索界面；期间 OP 被清空不应报错
//   2) 主动撤离 → 700ms 后结算；期间 OP 被清空不应报错
//   3) 强制撤离 → 700ms 后结算；期间 OP 被清空不应报错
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
  return { w, ev, errors };
}

function check(name, cond, detail) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (detail ? ' -> ' + detail : '')); }
}

async function scenario(name, setup, waitMs) {
  const { w, ev, errors } = await makePage();
  try {
    ev('setRandSeed(20260910); boot(); newRun(); applyClass("sword"); startOperation("sky");');
    await sleep(120);
    const started = setup(ev);
    if (!started) { check(name, false, '场景前置条件不成立'); return; }
    await sleep(waitMs);
    check(name, errors.length === 0, errors.slice(0, 2).join(' | '));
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

  console.log('\n----------------------------------------');
  console.log('通过', pass, '项，失败', fail, '项');
  if (fail > 0) process.exit(1);
  console.log('全部通过 ✓');
  process.exit(0);
})().catch((e) => {
  console.error('竞态回归异常：', e);
  process.exit(1);
});