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
  post: Post;
}>();
</script>

<template>
  <section class="py-8">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="mb-6">
        <h2 class="text-2xl font-bold text-slate-900">精选文章</h2>
      </div>

      <Card>
        <a :href="`/posts/${post.slug}`" class="flex flex-col md:flex-row">
          <div class="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
            <div class="flex items-center gap-3 mb-4">
              <Badge variant="primary">{{ getCategoryById(post.category)?.name }}</Badge>
              <span class="text-sm text-slate-500 flex items-center gap-1">
                <Calendar class="w-3.5 h-3.5" />
                {{ formatDate(post.pubDate) }}
              </span>
            </div>
            <h3
              class="text-2xl md:text-3xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors"
            >
              {{ post.title }}
            </h3>
            <p class="text-slate-600 mb-6 line-clamp-2">{{ post.description }}</p>
            <div class="flex items-center gap-4 mt-auto">
              <span class="text-sm text-slate-500 flex items-center gap-1"
                >
                <Clock class="w-3.5 h-3.5" />
                {{ post.readingTime }}
              </span>
              <span class="inline-flex items-center gap-1 text-sm font-medium text-primary-600"
              >
                阅读全文
                <ArrowRight class="w-4 h-4" />
              </span>
            </div>
          </div>
          <div
            class="md:w-1/2 bg-gradient-to-br from-primary-100 to-violet-100 min-h-[240px] md:min-h-[360px] flex items-center justify-center"
          >
            <div class="text-center p-8">
              <div
                class="w-20 h-20 mx-auto mb-4 rounded-2xl bg-white/80 flex items-center justify-center"
              >
                <span class="text-4xl">📝</span>
              </div>
              <p class="text-slate-500 text-sm">Featured Article</p>
            </div>
          </div>
        </a>
      </Card>
    </div>
  </section>
</template>
