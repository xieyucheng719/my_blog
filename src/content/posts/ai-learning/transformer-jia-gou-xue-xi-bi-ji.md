---
title: "Transformer 架构学习笔记"
description: "从零理解 Transformer 的核心机制：Self-Attention、多头注意力与位置编码。"
pubDate: 2026-07-08
category: "ai-learning"
tags: ["Transformer", "Attention", "深度学习"]
featured: false
---

# Transformer 架构学习笔记

Transformer 是当今几乎所有大模型的基础架构。理解 Transformer，就是理解现代 AI 的半壁江山。

## 核心创新

在 Transformer 出现之前，序列建模主要依赖 RNN 和 LSTM。它们的问题是难以并行计算，且长距离依赖捕捉能力有限。

Transformer 的核心创新是**完全基于注意力机制**，彻底抛弃了循环结构。

## Self-Attention 机制

Self-Attention 让序列中的每个位置都能直接关注到其他所有位置。

对于输入序列中的每个 token，我们计算三个向量：

- **Query（Q）**：查询向量
- **Key（K）**：键向量
- **Value（V）**：值向量

注意力分数通过以下方式计算：

```python
attention_scores = softmax(Q @ K.T / sqrt(d_k))
output = attention_scores @ V
```

除以 `sqrt(d_k)` 是为了防止点积过大导致 softmax 梯度消失。

## 多头注意力

Multi-Head Attention 是将 Q、K、V 投影到多个子空间，分别计算注意力，然后拼接起来。

这样做的好处是模型可以同时关注不同类型的信息。

## 位置编码

因为 Transformer 没有循环结构，所以需要显式告诉模型 token 的位置信息。原始论文使用正弦/余弦位置编码，现在也有很多改进方案如 RoPE、ALiBi 等。

## 总结

Transformer = Self-Attention + Feed-Forward + 残差连接 + 层归一化。

理解了这个基础架构，再去学习 BERT、GPT、T5 等模型就会轻松很多。
