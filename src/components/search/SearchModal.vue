<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import Fuse from 'fuse.js';
import { Search, X, FileText } from 'lucide-vue-next';

interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
}

const props = defineProps<{
  posts: Post[];
}>();

const isOpen = ref(false);
const query = ref('');

const fuse = computed(
  () =>
    new Fuse(props.posts, {
      keys: ['title', 'description', 'tags', 'category'],
      threshold: 0.3,
    })
);

const results = computed(() => {
  if (!query.value.trim()) return [];
  return fuse.value.search(query.value).slice(0, 8);
});

function toggle() {
  isOpen.value = !isOpen.value;
  query.value = '';
  if (isOpen.value) {
    setTimeout(() => {
      document.querySelector<HTMLInputElement>('#search-input')?.focus();
    }, 100);
  }
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    toggle();
  }
  if (e.key === 'Escape') {
    isOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});

defineExpose({ toggle });
</script>

<template>
  <slot :toggle="toggle" />
  <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
    <div class="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" @click="isOpen = false"></div>
    <div
      class="relative w-full max-w-2xl mx-4 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[70vh]"
    >
      <div class="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
        <Search class="w-5 h-5 text-slate-400" />
        <input
          id="search-input"
          v-model="query"
          type="text"
          placeholder="搜索文章标题、标签..."
          class="flex-1 bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
        />
        <button class="p-1 text-slate-400 hover:text-slate-600" @click="isOpen = false">
          <X class="w-5 h-5" />
        </button>
      </div>
      <div class="overflow-y-auto flex-1 p-2">
        <div v-if="!query" class="px-4 py-8 text-center text-slate-400 text-sm">输入关键词搜索文章</div>
        <div v-else-if="results.length === 0" class="px-4 py-8 text-center text-slate-500 text-sm">
          没有找到与 "{{ query }}" 相关的文章
        </div>
        <a
          v-for="result in results"
          :key="result.item.slug"
          :href="`/posts/${result.item.slug}`"
          class="flex items-start gap-3 px-4 py-3 hover:bg-slate-50 rounded-xl transition-colors"
          @click="isOpen = false"
        >
          <FileText class="w-5 h-5 text-primary-500 mt-0.5" />
          <div>
            <div class="font-medium text-slate-900">{{ result.item.title }}</div>
            <div class="text-sm text-slate-500 line-clamp-1">{{ result.item.description }}</div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>
