---
layout: page
---

# 项目

除了写文章，也做一些自己的小东西。

<div class="project-grid">
  <a class="project-card" href="https://github.com/njx1998/ipai-site" target="_blank" rel="noreferrer">
    <div class="project-card__head">
      <span class="project-card__name">专智云 · ipai-site</span>
      <span class="project-card__badge">可在线体验</span>
    </div>
    <p class="project-card__desc">
      知识产权 AI 工作台，42 个工具覆盖检索与情报、撰写与答复、挖掘与布局、附图与可视化、质检与审核、商标与合同、效率工具七大分类。零第三方依赖（Node 原生 HTTP + JSON 持久化 + 原生 ESM 单页应用），内置规则引擎可在浏览器端独立运行，并支持接入任意 OpenAI 兼容大模型增强。
    </p>
    <ul class="project-card__tags">
      <li>Node.js</li>
      <li>原生 ESM</li>
      <li>零依赖</li>
      <li>42 个工具</li>
      <li>AI 应用</li>
    </ul>
    <span class="project-card__link">在线体验 　·　 查看源码 →</span>
  </a>
  <a class="project-card" href="https://github.com/njx1998/ipassist-workbench" target="_blank" rel="noreferrer">
    <div class="project-card__head">
      <span class="project-card__name">知产辅助 · ipassist-workbench</span>
      <span class="project-card__badge">开源</span>
    </div>
    <p class="project-card__desc">
      AI 驱动的专利全流程智能工作台。覆盖辅助撰写、OA 答复、查新检索、交底助手、质检修订五个核心工作台，另有 TRIZ 挖掘、FTO 比对、专利布局等专业工具与十余个小工具。全部功能免费，AI 后端开放，可自行接入任意大模型。
    </p>
    <ul class="project-card__tags">
      <li>Vue 3</li>
      <li>Vite</li>
      <li>Element Plus</li>
      <li>AI 应用</li>
    </ul>
    <span class="project-card__link">查看源码 →</span>
  </a>
</div>

## 在线体验

[专智云 · 知识产权 AI 工作台](../ipai/index.html) 提供了浏览器端演示版：**42 个工具的真实规则引擎直接在页面里运行**，无需登录、无需后端。

<iframe
  src="../ipai/index.html"
  style="width:100%;height:760px;border:1px solid var(--vp-c-divider);border-radius:12px;margin-top:12px"
  loading="lazy"
  title="专智云 · 知识产权 AI 工作台在线演示"
></iframe>

> 演示版不包含案件管理、积分计费、DOCX 导出与存档，这些需要自建部署后端。

## 本地运行 ipai-site

```bash
git clone https://github.com/njx1998/ipai-site.git
cd ipai-site
npm start          # 无需 npm install，零第三方依赖
```

启动后打开 `http://127.0.0.1:5180`。可选：复制 `.env.example` 为 `.env` 并填写 `LLM_API_KEY` 等变量，即可接入任意 OpenAI 兼容大模型；不配置时所有工具走内置规则引擎，功能完整可用。

## 本地运行 ipassist-workbench

```bash
git clone https://github.com/njx1998/ipassist-workbench.git
cd ipassist-workbench
npm install
npm run dev
```

启动后打开 `http://localhost:5173`，点击右上角「AI 设置」填写本地 Ollama 或任意 OpenAI 兼容接口的地址、模型名与 API Key 即可。未接入大模型时，各功能会自动降级为内置演示数据，交互流程仍可完整走通。
