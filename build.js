// 将可维护的源码重新内联为可离线双击打开的单文件版本。
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const TEMPLATE_FILE = path.join(ROOT, 'index.template.html');
const OUTPUT_FILE = path.join(ROOT, 'index.html');
const SOURCE_FILES = [
  path.join(ROOT, 'src', 'storage.js'),
  path.join(ROOT, 'src', 'game.js')
];
const MARKER = '<script>\n/*__ECHO_CITY_SCRIPTS__*/\n</script>';

function normalizeSource(source, file) {
  if (/^\s*<script\b/i.test(source)) {
    throw new Error(`${path.relative(ROOT, file)} 应只包含 JavaScript，不应包含 <script> 标签`);
  }
  // 避免源码中的文本提前关闭宿主 HTML 的 script 元素。
  return source.replace(/^\uFEFF/, '').replace(/<\/script/gi, '<\\/script').trim() + '\n';
}

function render() {
  const template = fs.readFileSync(TEMPLATE_FILE, 'utf8');
  if (!template.includes(MARKER)) {
    throw new Error(`index.template.html 缺少唯一构建标记：${MARKER}`);
  }
  if (template.split(MARKER).length !== 2) {
    throw new Error('index.template.html 中构建标记必须且只能出现一次');
  }
  const source = SOURCE_FILES
    .map(file => normalizeSource(fs.readFileSync(file, 'utf8'), file))
    .join('\n');
  // 使用函数替换，避免源码里的 $& / $' 等被 String.replace 当作替换模式。
  return template.replace(MARKER, () => `<script>\n${source}</script>`);
}

const output = render();
if (process.argv.includes('--check')) {
  const current = fs.readFileSync(OUTPUT_FILE, 'utf8');
  if (current !== output) {
    console.error('❌ index.html 与源码或模板不同步。请运行 npm run build。');
    process.exitCode = 1;
  } else {
    console.log('✅ 单文件构建同步检查通过');
  }
} else {
  fs.writeFileSync(OUTPUT_FILE, output, 'utf8');
  console.log(`✅ 已生成 index.html（${Buffer.byteLength(output)} 字节），无需外部脚本即可离线运行`);
}
