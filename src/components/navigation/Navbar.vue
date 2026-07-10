<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { Search, Menu, X, Rss } from 'lucide-vue-next';
import SearchModal from '../search/SearchModal.vue';

interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
}

defineProps<{
  posts?: Post[];
}>();

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

function handleScroll() {
  isScrolled.value = window.scrollY > 10;
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <SearchModal :posts="posts || []" v-slot="{ toggle }">
    <header
      :class="[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5',
      ]"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="/" class="flex items-center gap-2 group">
          <div
            class="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/30 transition-shadow"
          >
            AI
          </div>
          <span class="font-bold text-lg text-slate-900">学习笔记</span>
        </a>

        <nav class="hidden md:flex items-center gap-8">
          <a href="/" class="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">首页</a>
          <a href="/posts" class="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">文章</a>
          <a href="/model-test" class="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">模型测试</a>
          <a href="/about" class="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">关于</a>
        </nav>

        <div class="flex items-center gap-2">
          <button
            class="hidden md:flex items-center gap-2 px-3 py-1.5 text-sm text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            @click="toggle"
          >
            <Search class="w-4 h-4" />
            <span>搜索</span>
            <kbd class="hidden lg:inline-block px-1.5 py-0.5 text-xs bg-white rounded border border-slate-200">Ctrl K</kbd>
          </button>
          <a
            href="/rss.xml"
            class="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            title="RSS"
          >
            <Rss class="w-5 h-5" />
          </a>
          <button
            class="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <Menu v-if="!isMobileMenuOpen" class="w-5 h-5" />
            <X v-else class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-lg"
      >
        <nav class="flex flex-col p-4 gap-2">
          <a
            href="/"
            class="px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg"
            @click="isMobileMenuOpen = false"
            >首页</a
          >
          <a
            href="/posts"
            class="px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg"
            @click="isMobileMenuOpen = false"
            >文章</a
          >
          <a
            href="/model-test"
            class="px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg"
            @click="isMobileMenuOpen = false"
            >模型测试</a
          >
          <a
            href="/about"
            class="px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg"
            @click="isMobileMenuOpen = false"
            >关于</a
          >
        </nav>
      </div>
    </header>
  </SearchModal>
</template>
