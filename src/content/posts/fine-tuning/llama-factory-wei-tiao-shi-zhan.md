---
title: "基于 LLaMA Factory 的大模型微调实战"
description: "从零开始使用 LLaMA Factory 进行大模型微调的完整流程，包含环境准备、数据格式、训练与导出。"
pubDate: 2026-07-14
category: "fine-tuning"
tags: ["LLaMA-Factory", "LoRA", "微调", "实战"]
featured: true
---

# 基于 LLaMA Factory 的大模型微调实战

LLaMA Factory 是目前最方便的大模型微调工具之一。它把数据预处理、训练、评估、导出、推理等流程整合到了一个统一的 Web UI 和 CLI 中，非常适合快速上手模型微调。

## 环境准备

### 安装依赖

```bash
git clone --depth 1 https://github.com/hiyouga/LLaMA-Factory.git
cd LLaMA-Factory
pip install -e ".[torch,metrics]"
```

如果需要使用 QLoRA，额外安装：

```bash
pip install bitsandbytes
```

### 验证安装

```bash
llamafactory-cli version
```

## 准备数据

LLaMA Factory 支持多种数据格式，最常用的是 `sharegpt` 格式：

```json
[
  {
    "conversations": [
      {
        "from": "human",
        "value": "请介绍一下 RAG"
      },
      {
        "from": "gpt",
        "value": "RAG（Retrieval-Augmented Generation）是一种结合检索和生成的技术..."
      }
    ]
  }
]
```

在 `data/dataset_info.json` 中注册你的数据集：

```json
{
  "my_dataset": {
    "file_name": "my_data.json",
    "formatting": "sharegpt",
    "columns": {
      "messages": "conversations"
    }
  }
}
```

## 使用 Web UI 训练

启动 Web 界面：

```bash
llamafactory-cli webui
```

在界面中配置：

1. **模型名称**：选择 `Qwen2.5-7B-Instruct` 或 `Llama-3-8B-Instruct`
2. **微调方法**：选择 `lora` 或 `qlora`
3. **数据集**：选择刚才注册的 `my_dataset`
4. **训练参数**：
   - 学习率：1e-4 到 5e-4
   - 训练轮数：3
   - LoRA rank：8 或 16
   - batch size：根据显存调整

点击 Start 开始训练。

## 使用命令行训练

如果更喜欢命令行，可以使用：

```bash
llamafactory-cli train \
  --stage sft \
  --do_train True \
  --model_name_or_path Qwen/Qwen2.5-7B-Instruct \
  --dataset my_dataset \
  --template qwen \
  --finetuning_type lora \
  --lora_target all \
  --output_dir ./saves/qwen2.5-lora \
  --per_device_train_batch_size 2 \
  --gradient_accumulation_steps 4 \
  --lr_scheduler_type cosine \
  --logging_steps 10 \
  --save_steps 100 \
  --learning_rate 1e-4 \
  --num_train_epochs 3 \
  --plot_loss True
```

## 模型导出与推理

训练完成后，可以合并 LoRA 权重并导出完整模型：

```bash
llamafactory-cli export \
  --model_name_or_path Qwen/Qwen2.5-7B-Instruct \
  --adapter_name_or_path ./saves/qwen2.5-lora \
  --template qwen \
  --finetuning_type lora \
  --export_dir ./exported_model \
  --export_size 2 \
  --export_device cpu \
  --export_legacy_format False
```

导出后就可以像普通模型一样加载推理了。

## 总结

LLaMA Factory 极大地降低了大模型微调的门槛。即使只有一块 16GB 或 24GB 显存的显卡，也能通过 QLoRA 微调出满足自己需求的模型。对于个人学习和项目实践来说，是非常推荐的工具。
