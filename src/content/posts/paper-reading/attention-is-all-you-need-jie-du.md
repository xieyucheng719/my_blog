---
title: "《Attention Is All You Need》论文解读"
description: "通俗解读 Transformer 开山之作，理解为什么注意力机制足以替代循环和卷积。"
pubDate: 2026-07-05
category: "paper-reading"
tags: ["Transformer", "论文", "Attention"]
featured: false
---

# 《Attention Is All You Need》论文解读

2017 年，Google 发表了《Attention Is All You Need》，提出了 Transformer 架构。这篇论文的标题本身就极具宣言性：只要注意力就够了。

## 论文背景

当时的序列转导模型（如机器翻译）主要基于 RNN 或 CNN。

- RNN：难以并行，长距离依赖弱
- CNN：远距离依赖需要多层卷积，计算复杂

作者提出了一种新的简单网络架构，完全基于注意力机制。

## 核心架构

论文中提出的 Transformer 包含：

- **Encoder**：6 个相同的层，每层有 Multi-Head Self-Attention 和 Feed-Forward
- **Decoder**：6 个相同的层，多了 Masked Multi-Head Attention
- **Attention 机制**：Scaled Dot-Product Attention 和 Multi-Head Attention

## 为什么叫 "All You Need"

作者证明，不需要复杂的循环或卷积结构，仅靠注意力机制就能达到甚至超越当时的 SOTA 效果。

在 WMT 2014 英德翻译任务上，Transformer 取得了 28.4 BLEU 的成绩，并且训练速度明显快于基于 RNN 的模型。

## 影响

这篇论文的影响力远超机器翻译领域。后来的 BERT、GPT、T5、ViT 等都建立在 Transformer 之上。

可以说，没有这篇论文，就没有今天的大模型时代。
