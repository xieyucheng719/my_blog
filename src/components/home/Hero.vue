<script setup lang="ts">
import { ArrowRight, Sparkles } from 'lucide-vue-next';
</script>

<template>
  <section class="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
    <!-- Background decoration -->
    <div class="absolute inset-0 -z-10">
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-primary-200/40 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl"></div>
    </div>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 text-center">
      <div
        class="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm mb-8 animate-fade-in"
      >
        <Sparkles class="w-4 h-4 text-primary-500" />
        <span class="text-sm text-slate-600">记录 AI 学习，追踪前沿技术</span>
      </div>

      <h1 class="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6 animate-slide-up">
        一个人的
        <span class="bg-gradient-to-r from-primary-600 to-violet-600 bg-clip-text text-transparent">
          AI 学习笔记
        </span>
      </h1>

      <p
        class="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto animate-slide-up"
        style="animation-delay: 0.1s"
      >
        分享大模型、Agent、RAG、多模态等领域的学习心得与实践记录。
      </p>

      <div
        class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
        style="animation-delay: 0.2s"
      >
        <a
          href="/posts"
          class="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
        >
          浏览文章
          <ArrowRight class="w-4 h-4" />
        </a>
        <a
          href="/about"
          class="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-700 border border-slate-200 rounded-xl font-medium hover:bg-slate-50 transition-colors"
        >
          了解更多
        </a>
      </div>
    </div>
  </section>
</template>
