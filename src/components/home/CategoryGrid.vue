<script setup lang="ts">
import { CATEGORIES, getCategoryById } from '../../consts';
import { Brain, Rocket, FileText, Wrench, SlidersHorizontal } from 'lucide-vue-next';

const icons: Record<string, typeof Brain> = {
  'ai-learning': Brain,
  'frontier-tech': Rocket,
  'fine-tuning': SlidersHorizontal,
  'paper-reading': FileText,
  'tools-practice': Wrench,
};
</script>

<template>
  <section class="py-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="mb-10">
        <h2 class="text-2xl font-bold text-slate-900">内容分类</h2>
        <p class="text-slate-500 mt-1">按主题浏览不同方向的笔记</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <a
          v-for="category in CATEGORIES"
          :key="category.id"
          :href="`/posts?category=${category.id}`"
          class="group relative p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-primary-200 transition-all duration-300 overflow-hidden"
        >
          <div
            :class="`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${category.color} opacity-10 rounded-bl-full group-hover:opacity-20 transition-opacity`"
          ></div>
          <div
            :class="`w-12 h-12 ${category.bgColor} rounded-xl flex items-center justify-center mb-4`"
          >
            <component :is="icons[category.id]" class="w-6 h-6 text-slate-700" />
          </div>
          <h3 class="font-bold text-slate-900 mb-1">{{ category.name }}</h3>
          <p class="text-sm text-slate-500">{{ category.description }}</p>
        </a>
      </div>
    </div>
  </section>
</template>
