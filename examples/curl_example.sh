#!/bin/bash
# =============================================================================
# BlueEagle AI Gateway - curl 调用示例
# 官方文档：https://ahg.codes
# =============================================================================

# ========== 配置 ==========
API_KEY="YOUR_API_KEY"  # 替换为你的API Key
BASE_URL="https://ahg.codes/v1"

# ========== 示例1：基础对话（GPT-4o） ==========
echo "===== 示例1：GPT-4o 基础对话 ====="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "你是一个有帮助的AI助手。"},
      {"role": "user", "content": "你好，请用一句话介绍蓝鹰AI网关。"}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "请安装python3或直接查看JSON输出"

echo -e "\n"

# ========== 示例2：Claude 对话 ==========
echo "===== 示例2：Claude 4 Sonnet 对话 ====="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-4-sonnet",
    "messages": [
      {"role": "user", "content": "What is the meaning of life?"}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "请安装python3或直接查看JSON输出"

echo -e "\n"

# ========== 示例3：Gemini 对话 ==========
echo "===== 示例3：Gemini 2.5 Pro 对话 ====="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "Explain machine learning in 3 sentences."}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "请安装python3或直接查看JSON输出"

echo -e "\n"

# ========== 示例4：流式输出 ==========
echo "===== 示例4：流式输出（SSE） ====="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "数到5"}
    ],
    "stream": true
  }'

echo -e "\n"

# ========== 示例5：查询可用模型列表 ==========
echo "===== 示例5：查询可用模型列表 ====="
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | python3 -m json.tool 2>/dev/null || echo "请安装python3或直接查看JSON输出"

echo -e "\n"
echo "获取API Key：https://ahg.codes"
