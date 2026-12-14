/**
 * 构建后生成 RSS feed（/feed.rss）。
 *
 * VitePress 自身不产出 RSS，这里直接扫描文章 frontmatter 生成，
 * 零额外依赖，避免为此引入 feed 插件。
 */
import fs from 'node:fs';
import path from 'node:path';

const POSTS_DIR = path.resolve('docs/blog/posts');
const OUT = path.resolve('docs/.vitepress/dist/feed.rss');

const SITE_URL = 'https://njx1998.github.io';
const BASE = '/jkpa/';
const HOST = `${SITE_URL}${BASE}`;
const SITE_TITLE = 'jkpa 的博客';
const SITE_DESC = '记录技术与生活：前端、后端、AI 与日常折腾';

/* 极简 frontmatter 解析：只取标量字段，够 RSS 用 */
function parseFrontmatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z_][\w-]*)\s*:\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (v) out[kv[1]] = v;
  }
  return out;
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

const escXml = (s) =>
  String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const posts = walk(POSTS_DIR)
  .map((file) => {
    const src = fs.readFileSync(file, 'utf8');
    const fm = parseFrontmatter(src);
    const rel = path.relative(POSTS_DIR, file).replace(/\\/g, '/').replace(/\.md$/, '');
    const url = `${HOST}blog/posts/${rel}`; /* cleanUrls：无尾斜杠，与 sitemap 一致 */
    // 正文首段作为摘要
    const body = src.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').trim();
    const firstPara = (body.split(/\r?\n\r?\n/).find((p) => p.trim() && !p.startsWith('#') && !p.startsWith('```')) || '').trim();
    const desc = fm.description || firstPara.replace(/[#*`>\[\]]/g, '').slice(0, 200);
    const date = fm.date ? new Date(fm.date) : fs.statSync(file).mtime;
    return {
      title: fm.title || path.basename(file, '.md'),
      url,
      desc,
      date: Number.isNaN(date.getTime()) ? new Date() : date,
      author: fm.author || 'jkpa',
      tags: (fm.tags || '').replace(/[\[\]]/g, '').split(',').map((t) => t.trim()).filter(Boolean),
    };
  })
  .sort((a, b) => b.date - a.date);

const items = posts
  .map(
    (p) => `    <item>
      <title>${escXml(p.title)}</title>
      <link>${escXml(p.url)}</link>
      <guid isPermaLink="true">${escXml(p.url)}</guid>
      <pubDate>${p.date.toUTCString()}</pubDate>
      <author>${escXml(p.author)}</author>
      <description>${escXml(p.desc)}</description>
${p.tags.map((t) => `      <category>${escXml(t)}</category>`).join('\n')}
    </item>`
  )
  .join('\n');

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escXml(SITE_TITLE)}</title>
    <link>${escXml(HOST)}</link>
    <description>${escXml(SITE_DESC)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escXml(HOST)}feed.rss" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

const distDir = path.dirname(OUT);
if (!fs.existsSync(distDir)) {
  console.error('[rss] 未找到构建产物，跳过');
  process.exit(0);
}
fs.writeFileSync(OUT, rss, 'utf8');
console.log(`[rss] 生成 feed.rss，收录 ${posts.length} 篇文章`);