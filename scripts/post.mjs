#!/usr/bin/env node
import { createInterface } from 'readline';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const CATEGORIES = [
  { id: 'ai-learning', name: 'AI 学习笔记' },
  { id: 'frontier-tech', name: '前沿技术' },
  { id: 'fine-tuning', name: '模型微调' },
  { id: 'paper-reading', name: '论文解读' },
  { id: 'tools-practice', name: '工具实践' },
];

const CATEGORIES_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
const CATEGORIES_BY_NAME = Object.fromEntries(CATEGORIES.map((c) => [c.name, c]));

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

function toSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s一-龥]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80);
}

function today() {
  return new Date().toISOString().split('T')[0];
}

function resolveCategory(input) {
  if (!input) return null;
  const normalized = input.trim().toLowerCase();
  return (
    CATEGORIES_BY_ID[normalized] ||
    CATEGORIES.find((c) => c.name.toLowerCase() === normalized) ||
    null
  );
}

function showHelp() {
  console.log(`
📝 AI 学习笔记发布工具

用法：
  npm run new:post                          交互式创建
  npm run new:post "标题" 分类 "描述" "标签"  快速创建
  npm run write "标题" 分类 "描述" "标签"     创建并打开编辑器

参数：
  标题        文章标题
  分类        分类 ID 或名称，如：fine-tuning / 模型微调
  描述        文章描述
  标签        用逗号分隔，如：LoRA,微调

选项：
  --featured, -f    设为精选文章
  --open, -o        创建后用 VS Code 打开
  --dev, -d         创建后启动本地开发服务器
  --help, -h        显示帮助

示例：
  npm run write "LoRA 微调入门" fine-tuning "LoRA 入门笔记" "LoRA,微调" --featured
`);
}

async function interactiveMode(defaults = {}) {
  console.log('📝 创建新文章\n');

  const title = defaults.title || (await ask('文章标题：'));
  if (!title) {
    console.log('❌ 标题不能为空');
    process.exit(1);
  }

  let category = null;
  if (defaults.category) {
    category = resolveCategory(defaults.category);
  }

  if (!category) {
    console.log('\n分类选项：');
    CATEGORIES.forEach((c, index) => {
      console.log(`  ${index + 1}. ${c.name} (${c.id})`);
    });
    const categoryInput = await ask('选择分类（1-5 或输入 ID/名称）：');
    category = resolveCategory(categoryInput);
    if (!category) {
      const index = parseInt(categoryInput, 10);
      if (index >= 1 && index <= CATEGORIES.length) {
        category = CATEGORIES[index - 1];
      }
    }
  }

  if (!category) {
    console.log('❌ 无效的分类选择');
    process.exit(1);
  }

  const description = defaults.description || (await ask('文章描述：'));
  const tagsInput = defaults.tags || (await ask('标签（用逗号分隔）：'));
  const tags = tagsInput
    .split(/[,，]/)
    .map((t) => t.trim())
    .filter(Boolean);

  let featured = defaults.featured;
  if (featured === undefined) {
    const featuredInput = await ask('是否设为精选文章？（y/N）：');
    featured = featuredInput.toLowerCase() === 'y';
  }

  return { title, category, description, tags, featured };
}

function parseArgs() {
  const args = process.argv.slice(2);
  const flags = {
    featured: false,
    open: false,
    dev: false,
    help: false,
  };

  const positional = [];

  for (const arg of args) {
    if (arg === '--featured' || arg === '-f') flags.featured = true;
    else if (arg === '--open' || arg === '-o') flags.open = true;
    else if (arg === '--dev' || arg === '-d') flags.dev = true;
    else if (arg === '--help' || arg === '-h') flags.help = true;
    else positional.push(arg);
  }

  return { flags, positional };
}

function createPost({ title, category, description, tags, featured }) {
  const slug = toSlug(title);
  const date = today();
  const fileName = `${date}-${slug}.md`;
  const dir = join(__dirname, '..', 'src', 'content', 'posts', category.id);
  const filePath = join(dir, fileName);

  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  const tagsLine = tags.length > 0 ? `\ntags: [${tags.map((t) => `"${t}"`).join(', ')}]` : '';

  const content = `---
title: "${title}"
description: "${description}"
pubDate: ${date}
category: "${category.id}"${tagsLine}
featured: ${featured}
---

# ${title}

在这里开始写作...
`;

  writeFileSync(filePath, content, 'utf-8');
  return { filePath, slug, date };
}

function openEditor(filePath) {
  console.log('📝 正在打开编辑器...');
  const editor = process.platform === 'win32' ? 'code.cmd' : 'code';
  const child = spawn(editor, [filePath], {
    detached: true,
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });
  child.on('error', (err) => {
    console.log(`⚠️ 无法打开编辑器：${err.message}`);
    console.log(`   请手动打开：${filePath}`);
  });
  child.unref();
}

function startDevServer() {
  console.log('🚀 正在启动本地开发服务器...');
  const child = spawn('npm', ['run', 'dev'], {
    stdio: 'inherit',
    shell: true,
  });
  child.on('error', (err) => {
    console.log(`⚠️ 启动开发服务器失败：${err.message}`);
  });
}

async function main() {
  const { flags, positional } = parseArgs();

  if (flags.help) {
    showHelp();
    rl.close();
    return;
  }

  let params;

  if (positional.length >= 2) {
    // 快速模式
    const [title, categoryInput, description = '', tagsInput = ''] = positional;
    const category = resolveCategory(categoryInput);
    if (!category) {
      console.log(`❌ 无效的分类：${categoryInput}`);
      console.log(`可用分类：${CATEGORIES.map((c) => c.id).join(', ')}`);
      process.exit(1);
    }
    params = {
      title,
      category,
      description,
      tags: tagsInput.split(/[,，]/).map((t) => t.trim()).filter(Boolean),
      featured: flags.featured,
    };
  } else if (positional.length === 1) {
    // 只给了标题，交互式补全
    params = await interactiveMode({ title: positional[0], featured: flags.featured });
  } else {
    // 完全交互式
    params = await interactiveMode({ featured: flags.featured });
  }

  const { filePath, slug, date } = createPost(params);
  const urlSlug = `${params.category.id}/${date}-${slug}`;

  console.log('\n✅ 文章已创建');
  console.log(`   文件：${filePath}`);
  console.log(`   分类：${params.category.name}`);
  console.log(`   本地预览：http://localhost:4321/posts/${urlSlug}`);

  rl.close();

  if (flags.open) {
    openEditor(filePath);
  }

  if (flags.dev) {
    startDevServer();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
