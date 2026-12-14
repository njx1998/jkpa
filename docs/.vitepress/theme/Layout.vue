<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData, useRoute } from 'vitepress';
import { VPBTheme } from '@chunge16/vitepress-blogs-theme';

const BaseLayout = VPBTheme.Layout;
const { frontmatter } = useData();
const route = useRoute();

const progress = ref(0);
const showTop = ref(false);
const showProgress = computed(() => frontmatter.value?.blog === 'post');
let scrollFrame = 0;
let mounted = false;

function syncScroll() {
  scrollFrame = 0;
  const y = window.scrollY;
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  showTop.value = y > 320;
  progress.value = showProgress.value && max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
}

function queueScroll() {
  if (mounted && !scrollFrame) scrollFrame = window.requestAnimationFrame(syncScroll);
}

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
}

watch(() => route.path, async () => {
  await nextTick();
  queueScroll();
});

onMounted(() => {
  mounted = true;
  syncScroll();
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll, { passive: true });
});

onBeforeUnmount(() => {
  mounted = false;
  window.cancelAnimationFrame(scrollFrame);
  window.removeEventListener('scroll', queueScroll);
  window.removeEventListener('resize', queueScroll);
});
</script>

<template>
  <div
    v-if="showProgress"
    class="jkpa-read-progress"
    aria-hidden="true"
    :style="{ transform: `scaleX(${progress})` }"
  />
  <BaseLayout />
  <button
    v-if="showTop"
    type="button"
    class="jkpa-back-top is-visible"
    aria-label="回到顶部"
    title="回到顶部"
    @click="scrollToTop"
  >
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 15l-6-6-6 6" />
    </svg>
  </button>
</template>
