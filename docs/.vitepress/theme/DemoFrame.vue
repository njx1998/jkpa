<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData, withBase } from 'vitepress';

const { isDark } = useData();
const demoUrl = withBase('/ipai/index.html');
const box = ref(null);
const frame = ref(null);
const disclosure = ref(null);
const summary = ref(null);
const expanded = ref(false);
const inlineHeight = ref(0);
let sizeObserver;

function sendTheme() {
  frame.value?.contentWindow?.postMessage({ type: 'jkpa-theme', dark: isDark.value }, location.origin);
}

function rememberInlineHeight() {
  if (box.value && !disclosure.value?.open) inlineHeight.value = box.value.offsetHeight;
}

function syncExpanded() {
  expanded.value = Boolean(disclosure.value?.open);
  if (!expanded.value) rememberInlineHeight();
}

async function collapse() {
  if (!disclosure.value?.open) return;
  disclosure.value.open = false;
  syncExpanded();
  await nextTick();
  summary.value?.focus({ preventScroll: true });
}

function onKeydown(event) {
  if (!disclosure.value?.open || event.key !== 'Escape' || event.defaultPrevented) return;
  event.preventDefault();
  void collapse();
}

function onFocus(event) {
  if (disclosure.value?.open && !box.value?.contains(event.target)) summary.value?.focus({ preventScroll: true });
}

function onMessage(event) {
  if (event.origin !== location.origin || event.source !== frame.value?.contentWindow) return;
  if (event.data?.type === 'jkpa-demo-ready') sendTheme();
  if (event.data?.type === 'jkpa-demo-collapse') void collapse();
}

watch(isDark, sendTheme);

onMounted(() => {
  rememberInlineHeight();
  if (typeof ResizeObserver !== 'undefined' && box.value) {
    sizeObserver = new ResizeObserver(rememberInlineHeight);
    sizeObserver.observe(box.value);
  }
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('focusin', onFocus);
  window.addEventListener('message', onMessage);
  sendTheme();
});

onBeforeUnmount(() => {
  sizeObserver?.disconnect();
  document.removeEventListener('keydown', onKeydown);
  document.removeEventListener('focusin', onFocus);
  window.removeEventListener('message', onMessage);
});
</script>

<template>
  <div class="demo-slot" :style="inlineHeight ? { '--inline-frame-height': `${inlineHeight}px` } : undefined">
    <div class="demo-backdrop" aria-hidden="true" @click="collapse"></div>
    <div ref="box" class="demo-frame" :role="expanded ? 'dialog' : undefined"
      :aria-modal="expanded ? 'true' : undefined" :aria-labelledby="expanded ? 'ipai-demo-title' : undefined">
      <div class="demo-frame__bar">
        <div class="demo-frame__identity">
          <span id="ipai-demo-title" class="demo-frame__title">专智云工作台</span>
          <span class="demo-frame__hint">图片仅在浏览器内处理</span>
        </div>
        <div class="demo-frame__actions">
          <details ref="disclosure" class="demo-frame__toggle" @toggle="syncExpanded">
            <summary ref="summary" class="demo-frame__expand" aria-controls="ipai-demo">
              <span class="demo-frame__label-enter">全屏</span>
              <span class="demo-frame__label-exit">退出全屏</span>
            </summary>
          </details>
          <a class="demo-frame__open" :href="demoUrl" target="_blank" rel="noopener noreferrer" aria-label="在新窗口打开专智云工作台">新窗口 <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <iframe id="ipai-demo" ref="frame" :src="demoUrl" loading="lazy" title="专智云 · 知识产权 AI 工作台在线演示" @load="sendTheme"></iframe>
    </div>
  </div>
</template>
