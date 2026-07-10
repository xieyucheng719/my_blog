---
title: "QLoRA：用 4-bit 量化实现大模型微调"
description: "在显存极其有限的情况下，使用 QLoRA 进行大模型微调的完整流程。"
pubDate: 2026-07-13
category: "fine-tuning"
tags: ["QLoRA", "量化", "LoRA"]
featured: false
---

# QLoRA：用 4-bit 量化实现大模型微调

QLoRA 是 LoRA 的进阶版本，通过 4-bit 量化进一步降低显存占用，让在消费级显卡上微调更大的模型成为可能。

## QLoRA 的核心技术

QLoRA 结合了三种技术：

1. **4-bit NormalFloat 量化**：一种针对正态分布权重优化的量化方法
2. **双量化**：对量化常数再次量化，进一步节省显存
3. **分页优化器**：利用 CPU 内存进行优化器状态的分页管理

## 显存对比

以 7B 模型为例：

| 方法 | 显存占用 |
|------|----------|
| 全参数微调 | ~80GB |
| LoRA 微调 | ~16GB |
| QLoRA 微调 | ~8GB |

## 简单示例

使用 PEFT 和 bitsandbytes：

```python
from transformers import AutoModelForCausalLM, BitsAndBytesConfig
from peft import LoraConfig, get_peft_model

bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype="float16",
)

model = AutoModelForCausalLM.from_pretrained(
    "meta-llama/Llama-2-7b-hf",
    quantization_config=bnb_config,
)

lora_config = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "v_proj"],
    lora_dropout=0.05,
)

model = get_peft_model(model, lora_config)
```

## 注意事项

- 4-bit 量化会轻微影响模型精度，但对多数下游任务影响很小
- 学习率通常需要比全参数微调更小
- 数据集质量比微调方法更重要

QLoRA 让单卡微调 13B、甚至 70B 模型成为可能，是个人研究和实验的利器。
