/**
 * 构建后处理：剔除中文站点用不到的 Inter 非拉丁子集字体。
 *
 * 背景：VitePress 默认主题内置 Inter，@font-face 用 unicode-range 分片。
 * 中文站点的中文字形由系统字体承担，浏览器只会请求 latin 两片，
 * 其余 cyrillic / greek / vietnamese / latin-ext 永不被请求，但会白白占用仓库体积。
 *
 * 做法：删除对应 woff2 文件 + 从产物 CSS 中移除这些 @font-face 规则。
 * 保留：inter-roman-latin.*、inter-italic-latin.*（英文/数字仍用 Inter）
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('docs/.vitepress/dist');
const ASSETS = path.join(DIST, 'assets');

/* 需要保留的 Inter 分片（latin 用精确匹配，避免误删 latin-ext） */
const KEEP = [/^inter-roman-latin\.[A-Za-z0-9_-]+\.woff2$/, /^inter-italic-latin\.[A-Za-z0-9_-]+\.woff2$/];

if (!fs.existsSync(ASSETS)) {
  console.error('[cleanup] 未找到构建产物：', ASSETS);
  process.exit(0);
}

const files = fs.readdirSync(ASSETS);
const dropFiles = files.filter((f) => /^inter-(roman|italic)-.+\.woff2$/.test(f) && !KEEP.some((re) => re.test(f)));

let freed = 0;
for (const f of dropFiles) {
  const p = path.join(ASSETS, f);
  freed += fs.statSync(p).size;
  fs.rmSync(p);
}

/* 从 CSS 中移除指向已删字体的 @font-face 块 */
const droppedNames = new Set(dropFiles.map((f) => f.replace(/\.woff2$/, '')));
// 产物 CSS 文件名形如 theme.xxxxx.css / style.xxxxx.css
const cssFiles = files.filter((f) => /\.css$/.test(f));
let removedRules = 0;

for (const css of cssFiles) {
  const p = path.join(ASSETS, css);
  const src = fs.readFileSync(p, 'utf8');
  // 逐个匹配 @font-face{...}，只删 src 指向被删文件的那几条
  const out = src.replace(/@font-face\{[^}]*\}/g, (rule) => {
    const m = rule.match(/url\([^)]*?([a-z0-9._-]+)\.woff2\)/i);
    if (m && droppedNames.has(m[1])) {
      removedRules++;
      return '';
    }
    return rule;
  });
  if (out !== src) fs.writeFileSync(p, out, 'utf8');
}

console.log(`[cleanup] 删除字体 ${dropFiles.length} 个，释放 ${(freed / 1024).toFixed(1)} KB`);
console.log(`[cleanup] 移除 @font-face 规则 ${removedRules} 条`);

/* 顺带校验：产物里引用的 woff2 是否都存在 */
const remainCss = cssFiles.map((f) => fs.readFileSync(path.join(ASSETS, f), 'utf8')).join('');
const refs = [...remainCss.matchAll(/url\([^)]*?([a-z0-9._-]+\.woff2)\)/gi)].map((m) => m[1]);
const missing = [...new Set(refs)].filter((r) => !fs.existsSync(path.join(ASSETS, r)));
if (missing.length) {
  console.error('[cleanup] 警告：CSS 引用了不存在的字体 →', missing.join(', '));
  process.exitCode = 1;
} else {
  console.log(`[cleanup] 校验通过：仍被引用的 ${new Set(refs).size} 个字体均存在`);
}