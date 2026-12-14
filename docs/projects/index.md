---
layout: page
title: 项目
description: jkpa 的知识产权工具项目与专智云在线演示。
---

<script setup>
import DemoFrame from '../.vitepress/theme/DemoFrame.vue';
</script>

<section class="projects-page" aria-label="项目">
  <h1 class="sr-only">项目</h1>
  <div class="project-grid">
    <article class="project-card">
      <div class="project-card__head">
        <div class="project-card__title-wrap">
          <span class="project-card__icon" aria-hidden="true">⚡</span>
          <div>
            <h2 class="project-card__name">专智云</h2>
            <span class="project-card__repo">ipai-site</span>
          </div>
        </div>
        <span class="project-card__badge">免登录体验</span>
      </div>
      <p class="project-card__desc">覆盖专利检索、撰写、附图、质检与商标合同的知识产权工作台。42 个工具可在浏览器内体验。</p>
      <ul class="project-card__tags">
        <li>Node.js</li>
        <li>原生 ESM</li>
        <li>零依赖</li>
      </ul>
      <div class="project-card__actions">
        <a class="project-card__try" href="#在线体验">在线体验 <span aria-hidden="true">↓</span></a>
        <a class="project-card__link" href="https://github.com/njx1998/ipai-site" target="_blank" rel="noopener noreferrer" aria-label="专智云 GitHub 仓库（需权限）">GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </article>
    <article class="project-card">
      <div class="project-card__head">
        <div class="project-card__title-wrap">
          <span class="project-card__icon" aria-hidden="true">🧩</span>
          <div>
            <h2 class="project-card__name">知产辅助</h2>
            <span class="project-card__repo">ipassist-workbench</span>
          </div>
        </div>
        <span class="project-card__badge project-card__badge--neutral">工作台</span>
      </div>
      <p class="project-card__desc">面向专利申请全流程，涵盖辅助撰写、OA 答复、查新、技术交底、质检，以及 TRIZ 挖掘和 FTO 比对。</p>
      <ul class="project-card__tags">
        <li>Vue 3</li>
        <li>Vite</li>
        <li>Element Plus</li>
      </ul>
      <div class="project-card__actions">
        <a class="project-card__link" href="https://github.com/njx1998/ipassist-workbench" target="_blank" rel="noopener noreferrer" aria-label="知产辅助 GitHub 仓库">GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  </div>

  <section class="projects-demo" aria-labelledby="在线体验">
    <h2 id="在线体验" class="projects-demo__heading">在线体验</h2>
    <DemoFrame />
  </section>
</section>
