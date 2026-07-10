#!/bin/bash
set -e

# 配置你的服务器信息
SERVER_USER="root"
SERVER_IP="your-server-ip"
SERVER_DIR="/var/www/blog"

echo "🚀 开始部署..."

# 构建静态站点
npm run build

# 同步到服务器
echo "📤 同步文件到服务器..."
rsync -avz --delete dist/ "${SERVER_USER}@${SERVER_IP}:${SERVER_DIR}/"

echo "✅ 部署完成！"
echo "🌐 请访问 https://your-domain.com"
