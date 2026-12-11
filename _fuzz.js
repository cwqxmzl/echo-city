// 回响之城 · 随机点击走查（fuzz）
//
// 与 _smoke.js 的分工：
//   - _smoke.js 走确定的正常路径，断言具体行为
//   - _fuzz.js 在「当前激活视图」里随机点击可点击元素，只断言一件事：
//     全程不出现未捕获运行时错误
//
// 历史上第 46/47 段（AI 剧情「看」指令崩溃、战斗结束残留点击崩溃）就是这类走查发现的。
// 用游戏内置的 setRandSeed 固定随机种子，因此路径可复现、不会 flaky。
//
// 运行：node _fuzz.js [--verbose]

'use strict';
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const VERBOSE = process.argv.includes('--verbose');

const SEEDS = [1, 42, 2026];
const STEPS = 150;
// 这些按钮只做展示/切换，点了没剧情推进，跳过以减少噪音
const SKIP_IDS = ['btn-quality', 'btn-help', 'help-box'];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const makeRng = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

let uncaughtSink = null;
process.on('uncaughtException', (e) => {
  const msg = '[uncaught] ' + ((e && e.stack) || String(e)).split('\n').slice(0, 3).join(' | ');
  if (uncaughtSink) uncaughtSink.push(msg);
  else {
    console.error('未捕获异常（未归属到任何种子）：', msg);
    process.exitCode = 1;
  }
});

async function runSeed(seed) {
  const errors = [];
  uncaughtSink = errors;
  const rng = makeRng(seed);

  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    url: 'http://localhost/',
    beforeParse(w) {
      w.scrollTo = () => {};
      w.alert = () => {};
      w.Math.random = rng;
    },
  });
  const w = dom.window;
  const d = w.document;
  w.addEventListener('error', (e) => {
    errors.push('window.error: ' + ((e.error && e.error.stack) || e.message).split('\n')[0]);
  });

  const ev = (expr) => {
    try {
      return w.eval(expr);
    } catch (e) {
      errors.push('eval: ' + e.message);
      return null;
    }
  };

  await sleep(400);
  ev('setRandSeed(' + seed + ')');
  ev('boot(); newRun();');
  await sleep(120);

  const candidates = () => {
    const view = d.querySelector('.view.active');
    if (!view) return [];
    return [...view.querySelectorAll('*')].filter((el) => {
      if (SKIP_IDS.includes(el.id)) return false;
      if (el.disabled) return false;
      return !!(el.onclick || el.getAttribute('data-action') || el.tagName === 'BUTTON');
    });
  };

  let clicks = 0;
  const views = new Set();
  for (let step = 0; step < STEPS && errors.length === 0; step++) {
    const viewId = ev('(document.querySelector(".view.active") || {}).id');
    if (viewId) views.add(viewId);
    const list = candidates();
    if (!list.length) {
      await sleep(40);
      continue;
    }
    const el = list[Math.floor(rng() * list.length)];
    try {
      el.click();
      clicks++;
    } catch (e) {
      errors.push('click: ' + ((e.stack || e.message) || '').split('\n')[0]);
    }
    await sleep(35);
  }

  const summary = JSON.parse(
    ev('JSON.stringify({view:(document.querySelector(".view.active")||{}).id||null, node:S.nodeId, run:S.run, hp:S.hp})') || '{}'
  );
  try { w.close(); } catch (e) { /* ignore */ }
  uncaughtSink = null;

  return { seed, clicks, views: [...views], summary, errors: [...new Set(errors)].slice(0, 8) };
}

(async () => {
  console.log('回响之城 随机点击走查（fuzz）');
  console.log('种子:', SEEDS.join(', '), '| 每种子步数:', STEPS);

  let failed = 0;
  for (const seed of SEEDS) {
    const r = await runSeed(seed);
    const status = r.errors.length === 0 ? '✓' : '✗';
    console.log(`  ${status} seed=${String(seed).padEnd(5)} 点击=${String(r.clicks).padEnd(4)} ` +
      `视图数=${String(r.views.length).padEnd(3)} 最终视图=${String(r.summary.view).padEnd(14)} 周目=${r.summary.run}`);
    if (VERBOSE) console.log('      视图:', r.views.join(' '));
    if (r.errors.length) {
      failed++;
      r.errors.forEach((e) => console.log('      ' + e));
    }
  }

  console.log('----------------------------------------');
  if (failed > 0) {
    console.log(`❌ ${failed}/${SEEDS.length} 个种子出现运行时错误`);
    process.exit(1);
  }
  console.log(`✅ ${SEEDS.length} 个种子全程无运行时错误`);
  process.exit(0);
})().catch((e) => {
  console.error('随机走查异常：', e);
  process.exit(1);
});