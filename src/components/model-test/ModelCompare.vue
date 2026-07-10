<script setup lang="ts">
import { ref } from 'vue';
import { Play, RotateCcw, AlertCircle, Bot } from 'lucide-vue-next';

interface ModelConfig {
  name: string;
  baseUrl: string;
  apiKey: string;
  temperature: number;
  response: string;
  loading: boolean;
  error: string;
}

const systemPrompt = ref('你是一个有帮助的 AI 助手。');
const userPrompt = ref('');

const modelA = ref<ModelConfig>({
  name: '',
  baseUrl: '',
  apiKey: '',
  temperature: 0.7,
  response: '',
  loading: false,
  error: '',
});

const modelB = ref<ModelConfig>({
  name: '',
  baseUrl: '',
  apiKey: '',
  temperature: 0.7,
  response: '',
  loading: false,
  error: '',
});

async function generate(model: ModelConfig) {
  if (!model.baseUrl.trim()) {
    model.error = '请输入 Base URL';
    return;
  }
  if (!model.name.trim()) {
    model.error = '请输入模型名称';
    return;
  }
  if (!userPrompt.value.trim()) {
    model.error = '请输入提示词';
    return;
  }

  model.loading = true;
  model.error = '';
  model.response = '';

  try {
    const res = await fetch(`${model.baseUrl.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(model.apiKey ? { Authorization: `Bearer ${model.apiKey}` } : {}),
      },
      body: JSON.stringify({
        model: model.name,
        messages: [
          { role: 'system', content: systemPrompt.value },
          { role: 'user', content: userPrompt.value },
        ],
        temperature: model.temperature,
        stream: false,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error?.message || `请求失败: ${res.status}`);
    }

    const data = await res.json();
    model.response = data.choices?.[0]?.message?.content || '（无输出）';
  } catch (err: any) {
    model.error = err.message || '请求出错';
  } finally {
    model.loading = false;
  }
}

async function runBoth() {
  await Promise.all([generate(modelA.value), generate(modelB.value)]);
}

function reset() {
  modelA.value.response = '';
  modelA.value.error = '';
  modelB.value.response = '';
  modelB.value.error = '';
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 py-6">
    <!-- Config section -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
      <h2 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
        <Bot class="w-5 h-5 text-primary-500" />
        模型配置
      </h2>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="p-4 bg-slate-50 rounded-xl">
          <h3 class="font-bold text-slate-900 mb-3">模型 A</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Base URL</label>
              <input
                v-model="modelA.baseUrl"
                type="text"
                class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="https://api.openai.com/v1"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">API Key</label>
              <input
                v-model="modelA.apiKey"
                type="password"
                class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="sk-..."
              />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">模型名称</label>
                <input
                  v-model="modelA.name"
                  type="text"
                  class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="gpt-4o-mini"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Temperature</label>
                <input
                  v-model.number="modelA.temperature"
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="p-4 bg-slate-50 rounded-xl">
          <h3 class="font-bold text-slate-900 mb-3">模型 B</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Base URL</label>
              <input
                v-model="modelB.baseUrl"
                type="text"
                class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="https://api.deepseek.com/v1"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">API Key</label>
              <input
                v-model="modelB.apiKey"
                type="password"
                class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="sk-..."
              />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">模型名称</label>
                <input
                  v-model="modelB.name"
                  type="text"
                  class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="deepseek-chat"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Temperature</label>
                <input
                  v-model.number="modelB.temperature"
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Prompt section -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
      <h2 class="text-lg font-bold text-slate-900 mb-4">测试提示词</h2>

      <div class="mb-4">
        <label class="block text-sm font-medium text-slate-700 mb-1">System Prompt</label>
        <input
          v-model="systemPrompt"
          type="text"
          class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div class="mb-4">
        <label class="block text-sm font-medium text-slate-700 mb-1">User Prompt</label>
        <textarea
          v-model="userPrompt"
          rows="4"
          class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="输入你想测试的提示词..."
        ></textarea>
      </div>

      <div class="flex items-center gap-3">
        <button
          :disabled="!userPrompt.trim() || modelA.loading || modelB.loading"
          class="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          @click="runBoth"
        >
          <Play class="w-4 h-4" />
          {{ modelA.loading || modelB.loading ? '生成中...' : '同时测试两个模型' }}
        </button>
        <button
          class="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-slate-700 border border-slate-200 rounded-lg font-medium hover:bg-slate-50 transition-colors"
          @click="reset"
        >
          <RotateCcw class="w-4 h-4" />
          清空结果
        </button>
      </div>
    </div>

    <!-- Results section -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h3 class="font-bold text-slate-900">模型 A：{{ modelA.name || '未配置' }}</h3>
        </div>
        <div class="p-6 min-h-[200px]">
          <div v-if="modelA.loading" class="flex items-center justify-center h-32 text-slate-500"
            >
            <div
              class="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mr-2"
            ></div>
            生成中...
          </div>
          <div v-else-if="modelA.error" class="flex items-start gap-2 text-red-600">
            <AlertCircle class="w-5 h-5 mt-0.5" />
            <div>
              <p class="font-medium">请求失败</p>
              <p class="text-sm">{{ modelA.error }}</p>
            </div>
          </div>
          <div v-else-if="modelA.response" class="prose prose-slate max-w-none">
            <pre class="whitespace-pre-wrap bg-transparent p-0 text-slate-700">{{ modelA.response }}</pre>
          </div>
          <div v-else class="text-slate-400 text-center py-12">等待测试...</div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h3 class="font-bold text-slate-900">模型 B：{{ modelB.name || '未配置' }}</h3>
        </div>
        <div class="p-6 min-h-[200px]">
          <div v-if="modelB.loading" class="flex items-center justify-center h-32 text-slate-500"
            >
            <div
              class="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mr-2"
            ></div>
            生成中...
          </div>
          <div v-else-if="modelB.error" class="flex items-start gap-2 text-red-600">
            <AlertCircle class="w-5 h-5 mt-0.5" />
            <div>
              <p class="font-medium">请求失败</p>
              <p class="text-sm">{{ modelB.error }}</p>
            </div>
          </div>
          <div v-else-if="modelB.response" class="prose prose-slate max-w-none">
            <pre class="whitespace-pre-wrap bg-transparent p-0 text-slate-700">{{ modelB.response }}</pre>
          </div>
          <div v-else class="text-slate-400 text-center py-12">等待测试...</div>
        </div>
      </div>
    </div>

    <!-- API hint -->
    <div class="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
      <p class="font-medium mb-1">💡 使用说明</p>
      <p>
        本页面使用 OpenAI 兼容格式的 API（/chat/completions）。支持 OpenAI、DeepSeek、SiliconFlow、DashScope、本地
        vLLM 等任何兼容该格式的服务。
      </p>
    </div>
  </div>
</template>
