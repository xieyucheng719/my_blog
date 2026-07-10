# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 常用命令

- `npm run dev` — 启动 Astro 开发服务器。
- `npm run build` — 构建静态站点到 `dist/` 目录。
- `npm run preview` — 本地预览生产构建结果。
- `npm run new:post` — 交互式创建新文章。
- `npm run write "<标题>" <分类> "<描述>" "<标签>"` — 创建文章并自动用 VS Code 打开。
- `npm run deploy` — 通过 `deploy.sh` 构建并部署到 Ubuntu 服务器。

`scripts/post.mjs` 的创建文章参数：

- `--featured` / `-f`：将文章设为首页精选。
- `--open` / `-o`：创建后用 VS Code 打开文件。
- `--dev` / `-d`：创建后启动本地开发服务器。

## 架构概述

这是一个基于 Astro 5 的静态生成中文 AI 技术博客。

- **框架**：Astro 静态输出模式。页面在构建时渲染为 HTML，生产环境不需要服务端运行时。
- **交互组件**：仅在需要客户端交互的地方使用 Vue 3 岛式组件（`client:load`），包括导航栏搜索/移动端菜单、模型对比页、提示词测试页。
- **样式**：Tailwind CSS，自定义 `primary` 色阶，整站固定浅色主题。全局样式在 `src/styles/global.css`。
- **内容**：文章通过 Astro Content Collections 管理，schema 定义在 `src/content.config.ts`。
- **分类**：`ai-learning`、`frontier-tech`、`fine-tuning`、`paper-reading`、`tools-practice`。定义在 `src/consts.ts`。新增分类需要同时更新 `src/consts.ts` 和 `src/content.config.ts` 中的 category enum。

## 内容规范

- 文章路径：`src/content/posts/<分类>/<YYYY-MM-DD>-<slug>.md`。
- 必填 frontmatter：`title`、`description`、`pubDate`、`category`。
- 可选 frontmatter：`tags`、`featured`、`updatedDate`、`cover`。
- `featured: true` 会将文章置顶到首页 Hero 区域。
- `src/consts.ts` 是站点元数据、分类定义、日期格式化和阅读时间计算的统一来源。

## 交互页面

`/model-test` 包含两个 Vue 页签：

- **模型对比**：左右对比两个模型的输出。每个模型独立配置 Base URL、API Key、模型名和 Temperature。调用 OpenAI 兼容格式的 `/chat/completions` 接口。
- **提示词测试**：用同一个模型对比两个提示词的效果。内置多种业务场景，选择后可自动填充 System Prompt 和两条 User Prompt。

## 部署说明

- `deploy.sh` 会先执行 `npm run build`，再通过 `rsync` 将 `dist/` 同步到配置的 Ubuntu 服务器。首次部署前需修改 `SERVER_USER`、`SERVER_IP`、`SERVER_DIR`。
- 生产服务器只需提供静态文件服务（如 Nginx），不需要 Node.js 运行时或数据库。
