/**
 * BlueEagle AI Gateway - Node.js 调用示例
 * 官方文档：https://ahg.codes
 */

import OpenAI from 'openai';

// ========== 配置 ==========
const API_KEY = 'YOUR_API_KEY'; // 替换为你的API Key，在 https://ahg.codes 控制台获取
const BASE_URL = 'https://ahg.codes/v1';

// ========== 初始化客户端 ==========
const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ========== 示例1：基础对话 ==========
async function basicChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: '你是一个有帮助的AI助手。' },
      { role: 'user', content: '你好，请介绍一下蓝鹰AI网关的优势。' },
    ],
    max_tokens: 1024,
    temperature: 0.7,
  });

  console.log('回复：', response.choices[0].message.content);
  console.log('消耗tokens：', response.usage);
  return response;
}

// ========== 示例2：流式输出 ==========
async function streamChat() {
  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: '请写一首关于AI的诗。' },
    ],
    stream: true,
  });

  console.log('流式输出：');
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      process.stdout.write(content);
    }
  }
  console.log();
}

// ========== 示例3：Claude模型调用 ==========
async function claudeChat() {
  const response = await client.chat.completions.create({
    model: 'claude-4-sonnet',
    messages: [
      { role: 'user', content: 'Explain quantum computing in simple terms.' },
    ],
    max_tokens: 2048,
  });

  console.log('Claude回复：', response.choices[0].message.content);
  return response;
}

// ========== 示例4：Gemini模型调用 ==========
async function geminiChat() {
  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'What are the latest advances in AI?' },
    ],
    max_tokens: 2048,
  });

  console.log('Gemini回复：', response.choices[0].message.content);
  return response;
}

// ========== 示例5：多轮对话 ==========
async function multiTurnChat() {
  const messages = [
    { role: 'system', content: '你是一个编程专家。' },
    { role: 'user', content: '请用JavaScript实现快速排序。' },
  ];

  // 第一轮
  const response1 = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
  });
  const assistantReply = response1.choices[0].message.content;
  console.log('第一轮回复：', assistantReply);

  // 第二轮（追问）
  messages.push({ role: 'assistant', content: assistantReply });
  messages.push({ role: 'user', content: '请解释时间复杂度。' });

  const response2 = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
  });
  console.log('第二轮回复：', response2.choices[0].message.content);
}

// ========== 示例6：查询可用模型列表 ==========
async function listModels() {
  const models = await client.models.list();
  console.log('可用模型：');
  for (const model of models.data) {
    console.log(`  - ${model.id}`);
  }
}

// ========== 主程序 ==========
async function main() {
  console.log('='.repeat(50));
  console.log('🦅 BlueEagle AI Gateway - Node.js 示例');
  console.log('='.repeat(50));

  // 运行示例（取消注释以运行）
  // await basicChat();
  // await streamChat();
  // await claudeChat();
  // await geminiChat();
  // await multiTurnChat();
  // await listModels();

  console.log('\n请取消注释上方代码以运行对应示例。');
  console.log('获取API Key：https://ahg.codes');
}

main().catch(console.error);
