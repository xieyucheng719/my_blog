<script setup lang="ts">
import { Github, Rss } from 'lucide-vue-next';
</script>

<template>
  <footer class="border-t border-slate-200 bg-white mt-auto">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="text-center md:text-left">
          <div class="flex items-center justify-center md:justify-start gap-2 mb-2">
            <div
              class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm"
            >
              AI
            </div>
            <span class="font-bold text-slate-900">学习笔记</span>
          </div>
          <p class="text-sm text-slate-500">记录 AI 学习之路，追踪前沿技术动态。</p>
        </div>

        <div class="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            class="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          >
            <Github class="w-5 h-5" />
          </a>
          <a
            href="/rss.xml"
            class="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          >
            <Rss class="w-5 h-5" />
          </a>
        </div>
      </div>

      <div class="mt-8 pt-8 border-t border-slate-100 text-center text-sm text-slate-400">
        © 2026 AI 学习笔记. All rights reserved.
      </div>
    </div>
  </footer>
</template>
