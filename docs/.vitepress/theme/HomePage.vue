<script setup>
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { usePosts } from '@chunge16/vitepress-blogs-theme';

const { posts } = usePosts();

const avatar = withBase('/images/avatar.jpg');

const list = computed(() => (Array.isArray(posts) ? posts : []));
const featured = computed(() => list.value[0]);
const rest = computed(() => list.value.slice(1, 3));

const CAT_LABEL = { article: '文章', tutorial: '教程', life: '生活', note: '笔记' };
const catName = (post) => {
  const c = post?.category;
  if (!c) return '笔记';
  const raw = typeof c === 'string' ? c : c.name || c.slug || c.title;
  return CAT_LABEL[raw] || raw || '笔记';
};
const dateText = (post) => post?.date?.raw || post?.date?.since || '';
const link = (post) => withBase(post?.url || '/blog/');

const plainText = (html) =>
  String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/[\u200b\u200c\u200d]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
const excerptText = (post, max = 110) => {
  const text = plainText(post?.excerpt);
  return text.length > max ? `${text.slice(0, max)}…` : text;
};
</script>

<template>
  <section class="jk-home" aria-label="站点首页">
    <!-- Hero -->
    <div class="jk-hero">
      <div class="jk-hero__copy">
        <span class="jk-chip"><i></i>{{ list.length }} 篇文章 · 持续更新</span>
        <h1>记录技术与生活，<br />把折腾<em>讲清楚</em>。</h1>
        <p>前端、后端、AI 与日常折腾。每篇都尽量给出可复现的步骤，而不是结论。</p>
        <div class="jk-actions">
          <a class="jk-btn jk-btn--primary" :href="link(featured)">读最新一篇 <span aria-hidden="true">→</span></a>
          <a class="jk-btn" :href="withBase('/projects/')">看项目</a>
          <a class="jk-rss" :href="withBase('/feed.rss')">RSS</a>
        </div>
      </div>

      <div class="jk-hero__visual">
        <span class="jk-halo" aria-hidden="true"></span>
        <img class="jk-avatar" :src="avatar" alt="jkpa 的头像" width="512" height="512" />
        <div class="jk-float jk-float--a" aria-hidden="true"><b>{{ list.length }}</b><span>篇文章</span></div>
        <div class="jk-float jk-float--b" aria-hidden="true"><b>13</b><span>个在线工具</span></div>
      </div>
    </div>

    <!-- 精选 -->
    <template v-if="featured">
      <div class="jk-sec">
        <h2>精选</h2>
        <a :href="withBase('/blog/')">全部文章 →</a>
      </div>
      <a class="jk-feature" :href="link(featured)">
        <div class="jk-feature__body">
          <span class="jk-kicker"><span class="jk-kicker__bar"></span>{{ catName(featured) }}</span>
          <h3>{{ featured.title }}</h3>
          <p class="jk-feature__excerpt">{{ excerptText(featured, 120) }}</p>
          <div class="jk-feature__meta">
            <span>{{ dateText(featured) }}</span>
            <span class="jk-feature__more">阅读全文 →</span>
          </div>
        </div>
        <div class="jk-feature__art" aria-hidden="true">
          <img class="jk-feature__img" :src="avatar" alt="" width="512" height="512" decoding="async" />
        </div>
      </a>
    </template>

    <!-- 更多 -->
    <div class="jk-sec">
      <h2>最新</h2>
      <a :href="withBase('/blog/archives')">按时间归档 →</a>
    </div>
    <div class="jk-grid">
      <a v-for="post in rest" :key="post.url" class="jk-card" :href="link(post)">
        <span class="jk-card__cat">{{ catName(post) }}</span>
        <h3>{{ post.title }}</h3>
        <p class="jk-card__excerpt">{{ excerptText(post, 92) }}</p>
        <span class="jk-card__date">{{ dateText(post) }}</span>
      </a>

      <a class="jk-card jk-card--project" :href="withBase('/projects/')">
        <span class="jk-card__cat jk-card__cat--project">项目</span>
        <h3>专智云 · 知识产权工作台</h3>
        <p class="jk-card__excerpt">13 个工具可在浏览器内直接体验，覆盖检索、撰写、附图、质检与商标合同。</p>
        <span class="jk-card__date">在线体验 →</span>
      </a>

      <a class="jk-card jk-card--about" :href="withBase('/blog/authors/jkpa')">
        <span class="jk-card__cat jk-card__cat--about">关于</span>
        <h3>jkpa</h3>
        <p class="jk-card__excerpt">前端、后端、AI 与日常折腾。写清楚一件事，比写得多更难。</p>
        <span class="jk-card__date">作者主页 →</span>
      </a>
    </div>

    <footer class="jk-home__foot">
      <span>© {{ new Date().getFullYear() }} jkpa · 用 VitePress 构建</span>
      <span>
        <a href="https://github.com/njx1998" target="_blank" rel="noopener noreferrer">GitHub</a>
        <i aria-hidden="true">·</i>
        <a :href="withBase('/feed.rss')">RSS</a>
      </span>
    </footer>
  </section>
</template>
