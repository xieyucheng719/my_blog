export const SITE_TITLE = 'AI 学习笔记';
export const SITE_DESCRIPTION = '记录 AI 学习之路，追踪前沿技术动态';

export const CATEGORIES = [
  {
    id: 'ai-learning',
    name: 'AI 学习笔记',
    description: '基础概念、模型原理与学习心得',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
  },
  {
    id: 'frontier-tech',
    name: '前沿技术',
    description: 'LLM、Agent、RAG、多模态等趋势解读',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50',
  },
  {
    id: 'fine-tuning',
    name: '模型微调',
    description: 'LoRA、QLoRA、全参数微调等实践记录',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-50',
  },
  {
    id: 'paper-reading',
    name: '论文解读',
    description: '经典论文与最新研究的通俗化解读',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
  },
  {
    id: 'tools-practice',
    name: '工具实践',
    description: 'Ollama、LangChain、向量数据库等部署实践',
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-50',
  },
] as const;

export function getCategoryById(id: string) {
  return CATEGORIES.find((c) => c.id === id);
}

export function formatDate(date: Date | string) {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

export function readingTime(content: string) {
  const wordsPerMinute = 300;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return `${minutes} 分钟`;
}
