"""
BlueEagle AI Gateway - Python 调用示例
官方文档：https://ahg.codes
"""

from openai import OpenAI

# ========== 配置 ==========
API_KEY = "YOUR_API_KEY"  # 替换为你的API Key，在 https://ahg.codes 控制台获取
BASE_URL = "https://ahg.codes/v1"

# ========== 初始化客户端 ==========
client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL,
)

# ========== 示例1：基础对话 ==========
def basic_chat():
    """基础对话示例"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "你是一个有帮助的AI助手。"},
            {"role": "user", "content": "你好，请介绍一下蓝鹰AI网关的优势。"},
        ],
        max_tokens=1024,
        temperature=0.7,
    )
    print("回复：", response.choices[0].message.content)
    print("消耗tokens：", response.usage)
    return response


# ========== 示例2：流式输出 ==========
def stream_chat():
    """流式输出示例"""
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "请写一首关于AI的诗。"},
        ],
        stream=True,
    )
    print("流式输出：")
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()


# ========== 示例3：Claude模型调用 ==========
def claude_chat():
    """Claude模型调用示例"""
    response = client.chat.completions.create(
        model="claude-4-sonnet",
        messages=[
            {"role": "user", "content": "Explain quantum computing in simple terms."},
        ],
        max_tokens=2048,
    )
    print("Claude回复：", response.choices[0].message.content)
    return response


# ========== 示例4：Gemini模型调用 ==========
def gemini_chat():
    """Gemini模型调用示例"""
    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "What are the latest advances in AI?"},
        ],
        max_tokens=2048,
    )
    print("Gemini回复：", response.choices[0].message.content)
    return response


# ========== 示例5：多轮对话 ==========
def multi_turn_chat():
    """多轮对话示例"""
    messages = [
        {"role": "system", "content": "你是一个编程专家。"},
        {"role": "user", "content": "请用Python实现快速排序。"},
    ]

    # 第一轮
    response1 = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
    )
    assistant_reply = response1.choices[0].message.content
    print("第一轮回复：", assistant_reply)

    # 第二轮（追问）
    messages.append({"role": "assistant", "content": assistant_reply})
    messages.append({"role": "user", "content": "请解释时间复杂度。"})

    response2 = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
    )
    print("第二轮回复：", response2.choices[0].message.content)


# ========== 示例6：查询可用模型列表 ==========
def list_models():
    """查询可用模型列表"""
    models = client.models.list()
    print("可用模型：")
    for model in models.data:
        print(f"  - {model.id}")


if __name__ == "__main__":
    print("=" * 50)
    print("🦅 BlueEagle AI Gateway - Python 示例")
    print("=" * 50)

    # 运行示例（取消注释以运行）
    # basic_chat()
    # stream_chat()
    # claude_chat()
    # gemini_chat()
    # multi_turn_chat()
    # list_models()

    print("\n请取消注释上方代码以运行对应示例。")
    print("获取API Key：https://ahg.codes")
