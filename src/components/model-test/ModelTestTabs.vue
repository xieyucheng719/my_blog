<script setup lang="ts">
import { ref } from 'vue';
import ModelCompare from './ModelCompare.vue';
import PromptTest from './PromptTest.vue';

const activeTab = ref<'model' | 'prompt'>('model');
</script>

<template>
  <div>
    <div class="max-w-6xl mx-auto px-4 sm:px-6 mb-6">
      <div class="flex items-center gap-2 p-1 bg-slate-100 rounded-xl inline-flex">
        <button
          :class="[
            'px-4 py-2 rounded-lg text-sm font-medium transition-all',
            activeTab === 'model'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900',
          ]"
          @click="activeTab = 'model'"
        >
          模型对比
        </button>
        <button
          :class="[
            'px-4 py-2 rounded-lg text-sm font-medium transition-all',
            activeTab === 'prompt'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900',
          ]"
          @click="activeTab = 'prompt'"
        >
          提示词测试
        </button>
      </div>
    </div>

    <ModelCompare v-if="activeTab === 'model'" />
    <PromptTest v-if="activeTab === 'prompt'" />
  </div>
</template>
