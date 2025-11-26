<template>
  <div class="chat-window">
    <!-- 主内容区 -->
    <div class="main-content" ref="messageContainer">
      <!-- 空状态（无对话时显示） -->
      <div v-if="messages.length === 0" class="empty-state">
        <div class="welcome-section">
          <h2 class="welcome-title">Hi, I am StreamChat</h2>
          <!-- <p class="welcome-desc">整合所有你可访问的资料，AI 搜索生成回答</p> -->
          <ChatInput v-model="inputMessage" @send="handleSendMessage" />
          <div class="mydiv"></div>
        </div>
      </div>

      <!-- 对话内容（有对话时显示） -->
      <div v-else class="conversation-area">
        <!-- 消息列表 -->
        <div class="messages-container">
          <div
            v-for="message in messages"
            :key="message.id"
            class="message-item"
          >
            <div :class="['message-bubble', message.role]">
              <div
                class="message-content"
                v-html="formatMessage(message.content)"
              ></div>
              <div class="message-time">
                {{ formatTime(message.timestamp) }}
              </div>
            </div>
          </div>

          <!-- AI思考中状态 -->
          <div v-if="isTyping" class="message-item">
            <div class="message-bubble assistant">
              <div class="typing-indicator">
                <span>AI正在思考中</span>
                <div class="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 输入框在对话区域内部 -->
        <div class="chat-input-container">
          <ChatInput v-model="inputMessage" @send="handleSendMessage" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import {
  IconUser,
  IconMoon,
  IconSun,
  IconImage,
  IconMore,
  IconArrowRight,
  IconTrophy,
} from "@arco-design/web-vue/es/icon";
import { marked } from "marked";
import ChatInput from "./ChatInput.vue";

// 响应式数据
const inputMessage = ref("");
const isTyping = ref(false);
const isDark = ref(false);
const networkSearch = ref(false);

// 模拟消息数据
const messages = ref<
  Array<{
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
  }>
>([]);

// 使用统计数据
const usageCount = ref(0);
const assistantCount = ref(0);
const userPercentage = ref(0);

// 建议问题
const suggestions = ref([
  { id: 1, text: "怎样改善职场沟通技巧？" },
  { id: 2, text: "StreamChat是什么？" },
  { id: 3, text: "如何有效管理每日任务？" },
]);

// 计算当前日期
const currentDate = computed(() => {
  const now = new Date();
  return `${now.getMonth() + 1}月${now.getDate()}日`;
});

// 事件处理
const sendMessage = async () => {
  if (!inputMessage.value.trim()) return;

  const userMessage = {
    id: Date.now().toString(),
    role: "user",
    content: inputMessage.value,
    timestamp: new Date(),
  };

  messages.value.push(userMessage);
  inputMessage.value = "";
  isTyping.value = true;

  // 更新使用统计
  usageCount.value++;

  // 模拟AI回复
  setTimeout(() => {
    const aiMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "这是AI的回复内容，我会尽力回答你的问题。",
      timestamp: new Date(),
    };
    messages.value.push(aiMessage);
    isTyping.value = false;
  }, 2000);
};

const handleImageUpload = () => {
  console.log("上传图片");
};

const toggleNetworkSearch = () => {
  networkSearch.value = !networkSearch.value;
  console.log("联网搜索:", networkSearch.value);
};

const askSuggestion = (question: string) => {
  inputMessage.value = question;
  sendMessage();
};

const toggleTheme = () => {
  isDark.value = !isDark.value;
  document.body.setAttribute("arco-theme", isDark.value ? "dark" : "light");
};

const showProfile = () => {
  console.log("显示个人中心");
};

const showSettings = () => {
  console.log("显示设置");
};

const logout = () => {
  console.log("退出登录");
};

// ChatInput 事件处理
const handleEdit = () => {
  console.log("编辑功能");
};

const handleDeepThinking = () => {
  console.log("深度思考模式");
};

const handleSkills = () => {
  console.log("打开技能面板");
};

const handleCut = () => {
  console.log("剪切功能");
};

const handleVoice = () => {
  console.log("语音输入");
};

// 处理 ChatInput 发送的消息
const handleSendMessage = (message: string) => {
  // 将消息设置到 inputMessage 中，然后调用原有的 sendMessage 函数
  inputMessage.value = message;
  sendMessage();
};

// 工具函数
const formatMessage = (content: string) => {
  return marked(content);
};

const formatTime = (timestamp: Date) => {
  return new Date(timestamp).toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
</script>

<style lang="less" scoped>
.mydiv {
  height: 150px;
}
.chat-window {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, sans-serif;

  .top-navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    background: #fff;
    border-bottom: 1px solid #e5e6eb;
    flex-shrink: 0;
    z-index: 100;

    .navbar-left {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1;

      .logo-container {
        .logo {
          .logo-circle {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            position: relative;
            overflow: hidden;

            .logo-gradient {
              width: 100%;
              height: 100%;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }
          }
        }
      }

      .brand-info {
        .brand-title {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: #1f2329;
          line-height: 1.2;
        }

        .brand-desc {
          margin: 2px 0 0 0;
          font-size: 12px;
          color: #86909c;
          line-height: 1.2;
        }
      }
    }

    .navbar-right {
      display: flex;
      align-items: center;
      gap: 8px;

      .navbar-btn {
        width: 32px;
        height: 32px;
        border-radius: 6px;
        border: none;
        background: transparent;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;

        &:hover {
          background: #f5f7fa;
        }

        .navbar-icon {
          font-size: 16px;
          color: #4e5969;
        }
      }

      .user-dropdown {
        .user-avatar {
          cursor: pointer;
          background: #165dff;
          color: white;
          border: none;
        }

        :deep(.arco-dropdown-list) {
          .logout-option {
            color: #f53f3f;
          }
        }
      }
    }
  }

  .main-content {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;

    .empty-state {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 40px 20px;
      min-height: 0;

      .welcome-section {
        text-align: center;
        width: 100%;
        margin: 0 auto;

        .welcome-logo {
          margin-bottom: 40px;

          .logo-circle.large {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            position: relative;
            overflow: hidden;
            margin: 0 auto;

            .logo-gradient {
              width: 100%;
              height: 100%;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }
          }
        }

        .welcome-title {
          margin: 0 0 16px 0;
          font-size: 32px;
          font-weight: 600;
          color: #1f2329;
          line-height: 1.2;
        }

        .welcome-desc {
          margin: 0 0 40px 0;
          font-size: 16px;
          color: #4e5969;
          line-height: 1.5;
        }
      }

      .bottom-cards {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        width: 100%;
        max-width: 800px;

        .usage-card {
          background: #fff;
          border-radius: 12px;
          padding: 24px;
          border: 1px solid #e5e6eb;
          position: relative;
          overflow: hidden;

          .usage-content {
            position: relative;
            z-index: 1;

            .usage-title {
              font-size: 14px;
              color: #4e5969;
              margin-bottom: 16px;
              line-height: 1.4;
            }

            .usage-count {
              display: flex;
              align-items: baseline;
              gap: 4px;
              margin-bottom: 12px;

              .count-number {
                font-size: 32px;
                font-weight: 600;
                color: #1f2329;
                line-height: 1;
              }

              .count-unit {
                font-size: 16px;
                color: #86909c;
              }
            }

            .usage-desc {
              font-size: 12px;
              color: #86909c;
              line-height: 1.4;
            }
          }

          .usage-decoration {
            position: absolute;
            top: 16px;
            right: 16px;
            font-size: 24px;
            color: #f7ba2a;
            opacity: 0.3;
          }
        }

        .suggestions-card {
          background: #fff;
          border-radius: 12px;
          padding: 24px;
          border: 1px solid #e5e6eb;

          .suggestions-title {
            font-size: 14px;
            font-weight: 500;
            color: #1f2329;
            margin-bottom: 16px;
          }

          .suggestions-list {
            display: flex;
            flex-direction: column;
            gap: 8px;

            .suggestion-item {
              padding: 8px 12px;
              border-radius: 6px;
              font-size: 13px;
              color: #4e5969;
              cursor: pointer;
              transition: all 0.2s;
              line-height: 1.4;

              &:hover {
                background: #f5f7fa;
                color: #165dff;
              }
            }
          }
        }
      }
    }

    .conversation-area {
      flex: 1;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      width: 70%;

      .messages-container {
        .message-item {
          margin-bottom: 24px;

          .message-bubble {
            width: 35%;
            min-width: 300px;

            &.user {
              margin: 0 auto 0 0;
              background: #165dff;
              color: white;
              border-radius: 16px 16px 4px 16px;
            }

            &.assistant {
              margin: 0 auto;
              background: #fff;
              border: 1px solid #e5e6eb;
              border-radius: 16px 16px 16px 4px;
            }

            .message-content {
              padding: 12px 16px;
              line-height: 1.6;
              word-wrap: break-word;

              :deep(p) {
                margin: 0;
              }

              :deep(pre) {
                background: #f5f7fa;
                padding: 8px 12px;
                border-radius: 6px;
                overflow-x: auto;
                font-size: 13px;
              }
            }

            .message-time {
              font-size: 11px;
              color: #86909c;
              margin-top: 6px;
              text-align: right;
              padding: 0 16px 4px;
            }
          }
        }

        .typing-indicator {
          padding: 12px 16px;
          background: #fff;
          border: 1px solid #e5e6eb;
          border-radius: 16px 16px 16px 4px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #4e5969;

          .typing-dots {
            display: flex;
            gap: 4px;

            span {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #165dff;
              animation: typing 1.4s infinite ease-in-out;

              &:nth-child(1) {
                animation-delay: -0.32s;
              }
              &:nth-child(2) {
                animation-delay: -0.16s;
              }
              &:nth-child(3) {
                animation-delay: 0s;
              }
            }
          }
        }
      }
    }
  }

  /* 居中输入框容器（无对话时） */
  .centered-input-container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    max-width: 680px;
    z-index: 10;

    .input-wrapper {
      padding: 0 24px;
    }
  }

  /* 底部输入框容器（有对话时） */
  .bottom-input-bar {
    flex-shrink: 0;
    background: #fff;
    border-top: 1px solid #e5e6eb;
    padding: 20px;

    .input-wrapper {
      max-width: 800px;
      margin: 0 auto;
    }
  }

  .chat-input-container {
    flex-shrink: 0;
    margin-top: auto;
    padding: 16px 0;
  }

  .input-wrapper {
    padding: 0 24px;
  }

  .input-box {
    display: flex;
    align-items: center;
    background: #fff;
    border: 1px solid #e5e6eb;
    border-radius: 8px;
    padding: 12px 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    transition: all 0.2s;

    &:focus-within {
      border-color: #165dff;
      box-shadow: 0 2px 8px rgba(22, 93, 255, 0.15);
    }

    .search-input {
      flex: 1;
      border: none;
      outline: none;
      font-size: 14px;
      color: #1f2329;
      background: transparent;
      padding: 8px 12px;
      line-height: 1.5;

      &::placeholder {
        color: #86909c;
      }
    }

    .input-actions {
      display: flex;
      align-items: center;
      gap: 8px;

      &.left {
        margin-right: 8px;
      }

      &.right {
        margin-left: 8px;
      }

      .action-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border: none;
        background: transparent;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.2s;
        color: #86909c;
        font-size: 16px;

        &:hover {
          background: #f5f7fa;
          color: #165dff;
        }

        &.network-search {
          width: auto;
          padding: 6px 12px;
          font-size: 13px;
          background: #f5f7fa;
          color: #4e5969;
          border-radius: 6px;
          line-height: 1.2;

          &:hover {
            background: #e8f3ff;
            color: #165dff;
          }
        }
      }

      .more-btn {
        width: 32px;
        height: 32px;
        border: none;
        background: transparent;
        border-radius: 6px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #86909c;
        font-size: 16px;
        transition: all 0.2s;

        &:hover {
          background: #f5f7fa;
          color: #165dff;
        }
      }

      .send-btn {
        width: 32px;
        height: 32px;
        border: none;
        background: #165dff;
        border-radius: 6px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 14px;
        transition: all 0.2s;

        &:hover:not(:disabled) {
          background: #0e4dc9;
        }

        &:disabled {
          background: #e5e6eb;
          color: #c9cdd4;
          cursor: not-allowed;
        }
      }
    }
  }
}

@keyframes typing {
  0%,
  80%,
  100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

// 响应式调整
@media (max-width: 768px) {
  .chat-window {
    .main-content {
      .empty-state {
        .bottom-cards {
          grid-template-columns: 1fr;
          gap: 16px;
        }
      }

      .conversation-area {
        padding: 16px;

        .messages-container {
          .message-item {
            .message-bubble {
              width: 80%;
              min-width: 250px;
            }
          }
        }
      }
    }

    .top-navbar {
      .navbar-left {
        .brand-info {
          .brand-title {
            font-size: 14px;
          }

          .brand-desc {
            display: none;
          }
        }
      }
    }
  }
}
</style>
