---
title: "使用 Ollama 本地部署 DeepSeek-R1"
description: "在本地机器上使用 Ollama 快速部署和运行 DeepSeek-R1 模型的完整步骤。"
pubDate: 2026-07-02
category: "tools-practice"
tags: ["Ollama", "DeepSeek", "本地部署"]
featured: false
---

# 使用 Ollama 本地部署 DeepSeek-R1

Ollama 是目前最方便的本地大模型运行工具之一。配合 DeepSeek-R1，可以在本地快速体验推理模型。

## 安装 Ollama

在 macOS 或 Linux 上，可以直接执行：

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Windows 用户可以从官网下载安装包。

## 拉取 DeepSeek-R1

```bash
ollama pull deepseek-r1:7b
```

根据你的显存大小，可以选择不同参数量的版本：

- 7b：适合 8GB 显存
- 14b：适合 16GB 显存
- 32b/70b：需要更大显存

## 运行模型

```bash
ollama run deepseek-r1:7b
```

进入交互界面后，就可以直接对话了。

## 通过 API 调用

Ollama 默认会暴露本地 API：

```bash
curl http://localhost:11434/api/generate -d '{
  "model": "deepseek-r1:7b",
  "prompt": "介绍一下 RAG"
}'
```

## 配合 WebUI 使用

如果想要图形界面，可以搭配 Open WebUI 一起使用，体验会更好。

```bash
docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main
```

## 总结

Ollama 极大降低了本地部署大模型的门槛。对于学习和实验来说，是非常合适的工具。
