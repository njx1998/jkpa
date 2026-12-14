import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitepress';
import { processData } from '@chunge16/vitepress-blogs-theme/config';

const currentYear = new Date().getFullYear();

const SITE_URL = 'https://njx1998.github.io';
const BASE = '/jkpa/';
const SITE_TITLE = 'jkpa 的博客';
const SITE_DESC = '记录技术与生活：前端、后端、AI 与日常折腾';
const SITE_AUTHOR = 'jkpa';
const OG_IMAGE = `${SITE_URL}${BASE}images/avatar.jpg`;

/* 站点根（带 base），用于 canonical / og:url / sitemap 拼接 */
const HOST = `${SITE_URL}${BASE}`;

/* 清理路径多余斜杠：/jkpa/ + /blog/ → https://.../jkpa/blog/ */
const joinUrl = (seg) => {
  const clean = String(seg || '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');
  return clean ? `${HOST}${clean}/` : HOST;
};

export default defineConfig({
  base: BASE,
  cleanUrls: true,
  title: SITE_TITLE,
  description: SITE_DESC,
  lang: 'zh-CN',
  lastUpdated: true,
  metaChunk: true,
  sitemap: {
    hostname: HOST,
    transformItems: (items) => items.filter((item) => !/(^|\/)404$/.test(item.url)),
  },
  head: [
    ['meta', { charset: 'utf-8' }],
    ['meta', { name: 'viewport', content: 'width=device-width,initial-scale=1' }],
    ['meta', { name: 'keywords', content: 'jkpa, blog, vitepress, 前端, 后端, AI, 技术笔记, 专利' }],
    ['meta', { name: 'author', content: SITE_AUTHOR }],
    ['meta', { name: 'theme-color', content: '#646cff' }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }],
    ['meta', { property: 'og:site_name', content: SITE_TITLE }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:alt', content: SITE_TITLE }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${BASE}favicon.svg` }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: SITE_TITLE, href: `${BASE}feed.rss` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
  ],
  themeConfig: {
    logo: '/favicon.svg',
    logoAlt: 'jkpa 的博客 - 返回首页',
    siteTitle: SITE_TITLE,
    lastUpdated: {
      text: '最后更新',
      formatOptions: { dateStyle: 'medium', timeStyle: 'short' },
    },
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        miniSearch: {
          searchOptions: {
            fuzzy: 0.2,
            prefix: true,
            boost: { title: 4, text: 2, titles: 1 },
          },
        },
        translations: {
          button: { buttonText: '搜索文章', buttonAriaLabel: '搜索文章' },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清除查询',
            backButtonTitle: '返回',
            noResultsText: '没有找到结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    nav: [
      { text: '首页', link: '/' },
      {
        text: '博客',
        activeMatch: '/blog/',
        items: [
          { text: '博客首页', link: '/blog/', activeMatch: '/blog/$' },
          { text: '标签', link: '/blog/tags', activeMatch: '/blog/tags' },
          { text: '档案', link: '/blog/archives', activeMatch: '/blog/archives' },
        ],
      },
      { text: '项目', link: '/projects/', activeMatch: '/projects/' },
    ],
    sidebar: [],
    blog: {
      title: 'Blog',
      description: '所有文章均由 jkpa 认真撰写！',
      defaultAuthor: 'jkpa',
      categoryIcons: {
        article: 'i-[carbon--notebook]',
        tutorial: 'i-[carbon--book]',
        document: 'i-[carbon--document]',
      },
      tagIcons: {
        blog: 'i-[carbon--blog]',
        vitepress: 'i-[carbon--development]',
        ai: 'i-[carbon--machine-learning-model]',
        git: 'i-[logos--git-icon]',
        javascript: 'i-[logos--javascript]',
      },
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/njx1998' }],
    docFooter: { prev: '上一篇', next: '下一篇' },
    outline: { level: 'deep', label: '本页目录' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    langMenuLabel: '切换语言',
    externalLinkIcon: true,
    footer: {
      message: 'Released under the MIT License.',
      copyright: `Copyright © 2026-${currentYear} jkpa`,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ['@chunge16/vitepress-blogs-theme'],
    },
    ssr: {
      noExternal: ['@chunge16/vitepress-blogs-theme'],
    },
    build: {
      /* 中文字体已由系统字体承担，剔除 VitePress 内置 Inter 的非拉丁子集，减小产物体积 */
      cssCodeSplit: true,
      chunkSizeWarningLimit: 900,
    },
  },
  async transformPageData(pageData, ctx) {
    await processData(pageData, ctx);

    // 为每个页面补充 canonical 与社交分享所需的 meta
    const fm = pageData.frontmatter;
    const url = joinUrl(pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, ''));
    const isHome = url === HOST;
    const isPost = /\/blog\/posts\//.test(url);
    const title = fm.title || pageData.title || SITE_TITLE;
    const description = fm.description || pageData.description || SITE_DESC;

    if (!fm.head) fm.head = [];
    fm.head.push(
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: isPost ? 'article' : 'website' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    );
    if (isPost && fm.date) {
      const d = new Date(fm.date);
      if (!Number.isNaN(d.getTime())) {
        fm.head.push(['meta', { property: 'article:published_time', content: d.toISOString() }]);
      }
    }
    if (isPost) fm.head.push(['meta', { property: 'article:author', content: SITE_AUTHOR }]);
  },
});