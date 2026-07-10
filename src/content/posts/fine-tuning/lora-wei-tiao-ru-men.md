---
title: "LoRA 微调入门"
description: "使用 LoRA 在消费级显卡上微调大模型的基础概念与实践流程。"
pubDate: 2026-07-12
category: "fine-tuning"
tags: ["LoRA", "微调", "PEFT"]
featured: false
---

# LoRA 微调入门

LoRA（Low-Rank Adaptation）是目前最流行的大模型高效微调方法之一。它的核心思想是：不直接微调原始模型的全部参数，而是在每层旁边引入一个低秩矩阵，只训练这个很小的矩阵。

## 为什么用 LoRA

全参数微调大模型需要巨大的显存和计算资源：

- 7B 模型的全参数微调通常需要 80GB+ 显存
- LoRA 微调 7B 模型可以在 16GB 甚至 8GB 显存上完成

LoRA 在保持大部分原始参数不变的情况下，只训练少量新增参数，从而实现高效微调。

## LoRA 的核心原理

对于原始权重矩阵 $W_0$，LoRA 引入两个低秩矩阵 $A$ 和 $B$：

```
h = W_0 * x + ΔW * x = W_0 * x + B * A * x
```

其中 $A$ 使用随机高斯初始化，$B$ 初始化为零，这样训练开始时 $ΔW = 0$，模型行为与原始模型一致。

## 关键超参数

- **rank（r）**：低秩矩阵的秩，常见取值 8、16、32、64、128
- **alpha**：缩放参数，通常设置为 rank 的 1 倍或 2 倍
- **target_modules**：要添加 LoRA 的模块，通常是 attention 层的 q_proj、v_proj 等

## 常用工具

- **PEFT**：Hugging Face 的高效微调库
- **Unsloth**：速度更快的 LoRA 微调框架
- **LLaMA-Factory**：一站式大模型微调平台

LoRA 让个人开发者也能在有限资源下微调自己的大模型，是入门模型微调的最佳起点。
