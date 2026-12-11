// 将可维护的源码重新内联为可离线双击打开的单文件版本。
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const TEMPLATE_FILE = path.join(ROOT, 'index.template.html');
const OUTPUT_FILE = path.join(ROOT, 'index.html');
// 拼接顺序即运行时依赖顺序：数据 → 状态 → 剧情 → 战斗 → 世界 → 界面 → 视图。
// 所有文件合并进同一个 <script>，因此它们共享同一个全局作用域（保持原有经典脚本语义）。
const GAME_SOURCES = [
  ['src/game/00-data-core.js', '品级 / 天赋 / 职业 / 技能 / 道具 / 敌人等基础数据'],
  ['src/game/10-data-worlds.js', '20 个跨世界箱庭世界定义、入场剧情与特色玩法'],
  ['src/game/20-data-meta.js', '队友 / 外挂 / 词条 / 数值平衡 / 区域 / 事件池 / 结局 / 章节事件图 / 自定义剧本'],
  ['src/game/30-core.js', '工具函数 / 全局状态 / STATE_KEYS / 存档读档'],
  ['src/game/40-progress.js', '属性 / 天赋抽取 / 开局初始化 / 职业 / 经验升级 / 背包 / 文本填充'],
  ['src/game/50-story.js', '安科骰子 / 节点渲染 / 跨周目态度 / 死亡结算 / 选项结算 / 重掷'],
  ['src/game/60-battle.js', '战斗核心 / 星铁式队友战斗 / 自动战斗'],
  ['src/game/70-world-treasure.js', '世界特色产物池与掉落'],
  ['src/game/71-world-story.js', '世界名录 / 入场 / 剧情线（倾向与多结局）'],
  ['src/game/72-ai-mode.js', 'AI 剧情模式（本地引擎 + 可选真实 LLM）'],
  ['src/game/73-survival.js', '生存沙盒模式'],
  ['src/game/74-operation.js', '世界模拟器 / 搜打撤行动'],
  ['src/game/80-hub.js', '箱庭地图与区域探索 / 万界枢纽'],
  ['src/game/85-panels.js', '情绪权重 / 回声档案 / 天气时间 / 事件权重'],
  ['src/game/90-views.js', '死亡轮回 / 结局 / 标题视图 / 启动'],
];

const SOURCE_FILES = [
  path.join(ROOT, 'src', 'storage.js'),
  ...GAME_SOURCES.map(([file]) => path.join(ROOT, file)),
];
const MARKER = '<script>\n/*__ECHO_CITY_SCRIPTS__*/\n</script>';

// 统一换行符：Windows 与 Linux 检出的行尾可能不同（CRLF / LF），
// 不做归一化的话同一份源码在不同平台会生成不同的 index.html，CI 的 --check 会失败。
function toLF(text) {
  return text.replace(/\r\n?/g, '\n');
}

function readText(file) {
  return toLF(fs.readFileSync(file, 'utf8')).replace(/^\uFEFF/, '');
}

function normalizeSource(source, file) {
  if (/^\s*<script\b/i.test(source)) {
    throw new Error(`${path.relative(ROOT, file)} 应只包含 JavaScript，不应包含 <script> 标签`);
  }
  // 避免源码中的文本提前关闭宿主 HTML 的 script 元素。
  return toLF(source).replace(/<\/script/gi, '<\\/script').trim() + '\n';
}

function render() {
  const template = readText(TEMPLATE_FILE);
  if (!template.includes(MARKER)) {
    throw new Error(`index.template.html 缺少唯一构建标记：${MARKER}`);
  }
  if (template.split(MARKER).length !== 2) {
    throw new Error('index.template.html 中构建标记必须且只能出现一次');
  }
  const source = SOURCE_FILES
    .map(file => normalizeSource(readText(file), file))
    .join('\n');
  // 使用函数替换，避免源码里的 $& / $' 等被 String.replace 当作替换模式。
  return template.replace(MARKER, () => `<script>\n${source}</script>`);
}

const output = render();
if (process.argv.includes('--check')) {
  const current = fs.existsSync(OUTPUT_FILE) ? readText(OUTPUT_FILE) : '';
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
