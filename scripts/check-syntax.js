#!/usr/bin/env node
// 语法检查：覆盖源码模块、构建脚本与测试脚本。
// 不用 shell 通配符，保证 Windows / Linux / macOS 行为一致。
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function collectGameModules() {
  const dir = path.join(ROOT, 'src', 'game');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => path.join(dir, f));
}

const files = [
  path.join(ROOT, 'src', 'storage.js'),
  ...collectGameModules(),
  path.join(ROOT, 'build.js'),
  path.join(ROOT, '_validate.js'),
  path.join(ROOT, '_smoke.js'),
];

let failed = 0;
for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (!fs.existsSync(file)) {
    console.error('✗ 文件不存在: ' + rel);
    failed++;
    continue;
  }
  try {
    new vm.Script(fs.readFileSync(file, 'utf8'), { filename: rel });
  } catch (e) {
    console.error('✗ 语法错误 ' + rel + ': ' + e.message);
    failed++;
  }
}

if (failed > 0) {
  console.error(`\n❌ 语法检查失败：${failed} 个文件`);
  process.exit(1);
}
console.log(`✅ 语法检查通过（${files.length} 个文件）`);