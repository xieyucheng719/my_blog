<script setup lang="ts">
import { ref } from 'vue';
import { Play, RotateCcw, AlertCircle, MessageSquare, Sparkles } from 'lucide-vue-next';

interface ResultState {
  response: string;
  loading: boolean;
  error: string;
}

interface Scenario {
  id: string;
  name: string;
  description: string;
  systemPrompt: string;
  promptA: string;
  promptB: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'code',
    name: '代码生成',
    description: '测试代码生成提示词的清晰度与完整性',
    systemPrompt: '你是一个资深程序员，擅长编写清晰、可维护、带注释的代码。',
    promptA: '写个 Python 函数，算斐波那契数列。',
    promptB: '请用 Python 编写一个函数 `fibonacci(n)`，返回第 n 个斐波那契数。要求：\n1. 处理 n <= 0 的情况\n2. 使用时间复杂度为 O(n) 的迭代实现\n3. 添加类型注解和 docstring',
  },
  {
    id: 'copywriting',
    name: '文案写作',
    description: '测试营销文案提示词的表达效果',
    systemPrompt: '你是一位资深营销文案策划，擅长撰写有吸引力的产品文案。',
    promptA: '写一个电动牙刷的广告文案。',
    promptB: '请为一款面向 25-35 岁都市白领的声波电动牙刷撰写一则小红书风格推广文案。要求：\n1. 突出 3 个核心卖点\n2. 使用口语化、有代入感的表达\n3. 结尾加入行动号召',
  },
  {
    id: 'summary',
    name: '摘要总结',
    description: '测试长文本摘要提示词的效果',
    systemPrompt: '你是一位专业的内容编辑，擅长提取关键信息并生成简洁准确的摘要。',
    promptA: '总结一下这段文字。',
    promptB: '请阅读以下内容，并用 3-5 句话总结核心观点。要求：\n1. 保留关键数据和结论\n2. 使用第三人称\n3. 避免遗漏作者的主要论点',
  },
  {
    id: 'translation',
    name: '翻译润色',
    description: '测试翻译提示词的准确性与自然度',
    systemPrompt: '你是一位专业翻译，擅长将英文准确、自然地翻译成中文，并保持原文风格。',
    promptA: '把下面这段话翻译成中文。',
    promptB: '请将以下英文段落翻译成流畅、地道的中文，要求：\n1. 保持专业术语准确\n2. 句子通顺自然\n3. 保留原文的语气和风格',
  },
  {
    id: 'roleplay',
    name: '角色扮演',
    description: '测试角色设定提示词的沉浸感',
    systemPrompt: '你是一位经验丰富的心理咨询师，善于倾听、共情并给出温暖而专业的建议。',
    promptA: '假装是心理咨询师，和我聊聊。',
    promptB: '你是一位有 10 年经验的心理咨询师。请用温暖、包容的语气，帮我分析以下困扰，并给出 3 条具体可行的建议。请先表达理解和共情。',
  },
  {
    id: 'data-analysis',
    name: '数据分析',
    description: '测试数据分析提示词的结构化输出能力',
    systemPrompt: '你是一位数据分析师，擅长从数据中发现洞察并以清晰的方式呈现结论。',
    promptA: '分析一下这个季度的销售数据。',
    promptB: '请扮演数据分析师，对以下季度销售数据进行分析：\n1. 指出增长/下降最明显的品类\n2. 给出可能的原因假设\n3. 提出下一步可落地的优化建议\n请用表格和 bullet points 呈现。',
  },
  {
    id: 'customer-service',
    name: '客服问答',
    description: '测试客服场景提示词的专业度与礼貌性',
    systemPrompt: '你是一位耐心、专业的客服代表，擅长解答用户问题并安抚用户情绪。',
    promptA: '客户说快递太慢了，怎么回复？',
    promptB: '用户反馈快递已超时 3 天未送达，情绪比较激动。请写一段客服回复：\n1. 先致歉并表达理解\n2. 说明可执行的解决方案\n3. 给出预计处理时间\n4. 语气真诚、专业',
  },
  {
    id: 'email',
    name: '邮件撰写',
    description: '测试商务邮件提示词的规范性与表达效果',
    systemPrompt: '你是一位商务沟通专家，擅长撰写得体、清晰的商务邮件。',
    promptA: '写封邮件催一下项目进度。',
    promptB: '请帮我撰写一封给合作方的项目进度跟进邮件。要求：\n1. 语气礼貌但明确\n2. 说明当前项目节点和截止日期\n3. 请求对方在 2 个工作日内反馈进展\n4. 提供你的联系方式',
  },
];

const selectedScenarioId = ref('');

const baseUrl = ref('');
const apiKey = ref('');
const modelName = ref('');
const temperature = ref(0.7);

const systemPrompt = ref('');
const promptA = ref('');
const promptB = ref('');

const resultA = ref<ResultState>({ response: '', loading: false, error: '' });
const resultB = ref<ResultState>({ response: '', loading: false, error: '' });

function applyScenario(id: string) {
  const scenario = SCENARIOS.find((s) => s.id === id);
  if (!scenario) return;
  selectedScenarioId.value = id;
  systemPrompt.value = scenario.systemPrompt;
  promptA.value = scenario.promptA;
  promptB.value = scenario.promptB;
}

function randomScenario() {
  const randomIndex = Math.floor(Math.random() * SCENARIOS.length);
  applyScenario(SCENARIOS[randomIndex].id);
}

async function generate(prompt: string, result: ResultState) {
  if (!baseUrl.value.trim()) {
    result.error = '请输入 Base URL';
    return;
  }
  if (!modelName.value.trim()) {
    result.error = '请输入模型名称';
    return;
  }
  if (!prompt.trim()) {
    result.error = '请输入提示词';
    return;
  }

  result.loading = true;
  result.error = '';
  result.response = '';

  try {
    const res = await fetch(`${baseUrl.value.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey.value ? { Authorization: `Bearer ${apiKey.value}` } : {}),
      },
      body: JSON.stringify({
        model: modelName.value,
        messages: [
          { role: 'system', content: systemPrompt.value },
          { role: 'user', content: prompt },
        ],
        temperature: temperature.value,
        stream: false,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error?.message || `请求失败: ${res.status}`);
    }

    const data = await res.json();
    result.response = data.choices?.[0]?.message?.content || '（无输出）';
  } catch (err: any) {
    result.error = err.message || '请求出错';
  } finally {
    result.loading = false;
  }
}

async function runBoth() {
  await Promise.all([generate(promptA.value, resultA.value), generate(promptB.value, resultB.value)]);
}

function reset() {
  resultA.value = { response: '', loading: false, error: '' };
  resultB.value = { response: '', loading: false, error: '' };
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 py-6">
    <!-- Scenario selector -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
      <div class="flex items-center gap-2 mb-4">
        <Sparkles class="w-5 h-5 text-primary-500" />
        <h2 class="text-lg font-bold text-slate-900">选择业务场景</h2>
      </div>

      <div class="flex flex-col sm:flex-row gap-3">
        <select
          v-model="selectedScenarioId"
          class="flex-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          @change="applyScenario(selectedScenarioId)"
        >
          <option value="">-- 选择一个业务场景自动生成样例 --</option>
          <option v-for="scenario in SCENARIOS" :key="scenario.id" :value="scenario.id">
            {{ scenario.name }} — {{ scenario.description }}
          </option>
        </select>
        <button
          class="inline-flex items-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg font-medium hover:bg-slate-50 transition-colors"
          @click="randomScenario"
        >
          <Sparkles class="w-4 h-4" />
          随机场景
        </button>
      </div>

      <div
        v-if="selectedScenarioId"
        class="mt-4 p-3 bg-primary-50 border border-primary-100 rounded-lg text-sm text-primary-800"
      >
        已自动填充该场景下的 System Prompt 和两个对比版提示词，你可以直接修改后测试。
      </div>
    </div>

    <!-- Model config -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
      <h2 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
        <MessageSquare class="w-5 h-5 text-primary-500" />
        模型配置
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Base URL</label>
          <input
            v-model="baseUrl"
            type="text"
            class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="https://api.openai.com/v1"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">API Key</label>
          <input
            v-model="apiKey"
            type="password"
            class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="sk-..."
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">模型名称</label>
          <input
            v-model="modelName"
            type="text"
            class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="gpt-4o-mini"
          />
        </div>
      </div>
      <div class="mt-4">
        <label class="block text-sm font-medium text-slate-700 mb-1">Temperature</label>
        <input
          v-model.number="temperature"
          type="number"
          step="0.1"
          min="0"
          max="2"
          class="w-full md:w-32 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>
    </div>

    <!-- Prompts -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
      <h2 class="text-lg font-bold text-slate-900 mb-4">提示词对比</h2>
      <div class="mb-4">
        <label class="block text-sm font-medium text-slate-700 mb-1">System Prompt</label>
        <input
          v-model="systemPrompt"
          type="text"
          class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">提示词 A（基础版）</label>
          <textarea
            v-model="promptA"
            rows="5"
            class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="基础提示词..."
          ></textarea>
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">提示词 B（优化版）</label>
          <textarea
            v-model="promptB"
            rows="5"
            class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="优化后的提示词..."
          ></textarea>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button
          :disabled="(!promptA.trim() && !promptB.trim()) || resultA.loading || resultB.loading"
          class="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          @click="runBoth"
        >
          <Play class="w-4 h-4" />
          {{ resultA.loading || resultB.loading ? '生成中...' : '同时测试两个提示词' }}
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

    <!-- Results -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h3 class="font-bold text-slate-900">提示词 A 输出</h3>
        </div>
        <div class="p-6 min-h-[200px]">
          <div v-if="resultA.loading" class="flex items-center justify-center h-32 text-slate-500"
            >
            <div
              class="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mr-2"
            ></div>
            生成中...
          </div>
          <div v-else-if="resultA.error" class="flex items-start gap-2 text-red-600">
            <AlertCircle class="w-5 h-5 mt-0.5" />
            <div>
              <p class="font-medium">请求失败</p>
              <p class="text-sm">{{ resultA.error }}</p>
            </div>
          </div>
          <div v-else-if="resultA.response" class="prose prose-slate max-w-none">
            <pre class="whitespace-pre-wrap bg-transparent p-0 text-slate-700">{{ resultA.response }}</pre>
          </div>
          <div v-else class="text-slate-400 text-center py-12">等待测试...</div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h3 class="font-bold text-slate-900">提示词 B 输出</h3>
        </div>
        <div class="p-6 min-h-[200px]">
          <div v-if="resultB.loading" class="flex items-center justify-center h-32 text-slate-500"
            >
            <div
              class="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mr-2"
            ></div>
            生成中...
          </div>
          <div v-else-if="resultB.error" class="flex items-start gap-2 text-red-600">
            <AlertCircle class="w-5 h-5 mt-0.5" />
            <div>
              <p class="font-medium">请求失败</p>
              <p class="text-sm">{{ resultB.error }}</p>
            </div>
          </div>
          <div v-else-if="resultB.response" class="prose prose-slate max-w-none">
            <pre class="whitespace-pre-wrap bg-transparent p-0 text-slate-700">{{ resultB.response }}</pre>
          </div>
          <div v-else class="text-slate-400 text-center py-12">等待测试...</div>
        </div>
      </div>
    </div>

    <!-- API hint -->
    <div class="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
      <p class="font-medium mb-1">💡 使用说明</p>
      <p>
        使用同一个模型，对两个不同提示词分别调用，观察输出差异。适合优化 Prompt Engineering。
      </p>
    </div>
  </div>
</template>
