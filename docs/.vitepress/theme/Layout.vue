<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { inBrowser, useData, useRoute } from 'vitepress';
import { VPBTheme } from '@chunge16/vitepress-blogs-theme';

const BaseLayout = VPBTheme.Layout;
const { isDark, frontmatter } = useData();
const route = useRoute();

const progress = ref(0);
const showTop = ref(false);

const showProgress = computed(() => frontmatter.value?.layout !== 'home' && frontmatter.value?.layout !== 'page');

function syncScroll() {
  if (!inBrowser) return;
  const y = window.scrollY || document.documentElement.scrollTop || 0;
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  showTop.value = y > 320;
  progress.value = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
}

function scrollToTop() {
  if (!inBrowser) return;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* 将当前深浅主题状态同步给内嵌演示 iframe */
function syncIframeTheme() {
  if (!inBrowser) return;
  const msg = { type: 'jkpa-theme', dark: !!isDark.value };
  for (const frame of document.querySelectorAll('.demo-frame iframe')) {
    try {
      frame.contentWindow?.postMessage(msg, '*');
    } catch {
      /* ignore cross-origin */
    }
  }
}

/* 项目页演示框「展开 / 收起」交互（支持 Esc 退出） */
function onDocClick(e) {
  const btn = e.target?.closest?.('.demo-frame__expand');
  if (!btn) return;
  const box = btn.closest('.demo-frame');
  if (!box) return;
  const expanded = box.classList.toggle('is-expanded');
  btn.textContent = expanded ? '收起 ↙' : '全屏 ↗';
  document.body.style.overflow = expanded ? 'hidden' : '';
}

function onKeyDown(e) {
  if (e.key !== 'Escape') return;
  const box = document.querySelector('.demo-frame.is-expanded');
  if (!box) return;
  box.classList.remove('is-expanded');
  const btn = box.querySelector('.demo-frame__expand');
  if (btn) btn.textContent = '全屏 ↗';
  document.body.style.overflow = '';
}

function onMessage(e) {
  if (e.data && e.data.type === 'jkpa-demo-ready') syncIframeTheme();
}

watch(isDark, () => syncIframeTheme());
watch(
  () => route.path,
  () => {
    setTimeout(() => {
      syncScroll();
      syncIframeTheme();
    }, 60);
  }
);

onMounted(() => {
  syncScroll();
  syncIframeTheme();
  window.addEventListener('scroll', syncScroll, { passive: true });
  window.addEventListener('resize', syncScroll, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('message', onMessage);
  document.addEventListener('click', onDocClick);
});

onBeforeUnmount(() => {
  if (!inBrowser) return;
  window.removeEventListener('scroll', syncScroll);
  window.removeEventListener('resize', syncScroll);
  window.removeEventListener('keydown', onKeyDown);
  window.removeEventListener('message', onMessage);
  document.removeEventListener('click', onDocClick);
  document.body.style.overflow = '';
});
</script>

<template>
  <div
    v-if="showProgress"
    class="jkpa-read-progress"
    aria-hidden="true"
    :style="{ transform: `scaleX(${progress / 100})` }"
  />
  <BaseLayout />
  <button
    type="button"
    class="jkpa-back-top"
    :class="{ 'is-visible': showTop }"
    aria-label="回到顶部"
    title="回到顶部"
    @click="scrollToTop"
  >
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 15l-6-6-6 6" />
    </svg>
  </button>
</template>
