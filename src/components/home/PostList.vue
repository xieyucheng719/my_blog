<script setup lang="ts">
import { Calendar, Clock, ArrowRight } from 'lucide-vue-next';
import { formatDate, getCategoryById } from '../../consts';
import Card from '../ui/Card.vue';
import Badge from '../ui/Badge.vue';

interface Post {
  slug: string;
  title: string;
  description: string;
  pubDate: Date | string;
  category: string;
  tags: string[];
  readingTime: string;
}

defineProps<{
  posts: Post[];
  title?: string;
  showViewAll?: boolean;
}>();
</script>

<template>
  <section class="py-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="flex items-end justify-between mb-8">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">{{ title || '最新文章' }}</h2>
          <p class="text-slate-500 mt-1">最近的思考与学习记录</p>
        </div>
        <a
          v-if="showViewAll"
          href="/posts"
          class="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          查看全部
          <ArrowRight class="w-4 h-4" />
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card v-for="post in posts" :key="post.slug" class="flex flex-col h-full">
          <a :href="`/posts/${post.slug}`" class="flex flex-col h-full p-6">
            <div class="flex items-center gap-3 mb-3">
              <Badge variant="primary">{{ getCategoryById(post.category)?.name }}</Badge>
              <span class="text-xs text-slate-500 flex items-center gap-1"
                >
                <Calendar class="w-3 h-3" />
                {{ formatDate(post.pubDate) }}
              </span>
            </div>
            <h3
              class="text-lg font-bold text-slate-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors"
            >
              {{ post.title }}
            </h3>
            <p class="text-sm text-slate-600 mb-4 line-clamp-3 flex-1">
              {{ post.description }}
            </p>
            <div class="flex items-center gap-3 pt-4 border-t border-slate-100"
              >
              <span class="text-xs text-slate-500 flex items-center gap-1"
                >
                <Clock class="w-3 h-3" />
                {{ post.readingTime }}
              </span>
            </div>
          </a>
        </Card>
      </div>

      <div v-if="showViewAll" class="mt-8 text-center sm:hidden">
        <a href="/posts" class="inline-flex items-center gap-1 text-sm font-medium text-primary-600"
        >
          查看全部
          <ArrowRight class="w-4 h-4" />
        </a>
      </div>
    </div>
  </section>
</template>
