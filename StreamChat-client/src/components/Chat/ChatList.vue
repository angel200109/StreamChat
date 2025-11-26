<template>
  <div class="chat-list">
    <!-- 应用标题 -->
    <div class="app-header">
      <h1 class="app-title">StreamChat</h1>
    </div>

    <!-- 菜单列表 -->
    <div class="menu-section">
      <div class="menu-item active" @click="createNewChat">
        <icon-refresh class="menu-icon" />
        <span>新对话</span>
      </div>
      <div class="menu-item" @click="openPersonalLibrary">
        <icon-folder class="menu-icon" />
        <span>个人知识库</span>
      </div>
      <div class="menu-item" @click="openSharedLibrary">
        <icon-share-alt class="menu-icon" />
        <span>共享知识库</span>
        <icon-right class="expand-icon" />
      </div>
    </div>

    <!-- 历史对话 -->
    <div class="history-section">
      <div class="section-title">历史对话</div>
      <div class="history-list">
        <div
          v-for="chat in chatList"
          :key="chat.id"
          class="history-item"
          :class="{ active: chat.id === currentChatId }"
          @click="switchChat(chat.id)"
        >
          <div class="chat-title">{{ chat.title }}</div>
        </div>
      </div>
    </div>

    <!-- 底部选项 -->
    <div class="bottom-section">
      <div class="menu-item feedback" @click="openFeedback">
        <icon-notification class="menu-icon" />
        <span>提交反馈</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  IconMessage,
  IconRefresh,
  IconFolder,
  IconShareAlt,
  IconRight,
  IconNotification
} from "@arco-design/web-vue/es/icon";

// 响应式数据
const currentChatId = ref("1");

// 模拟聊天列表数据
const chatList = ref([
  {
    id: "1",
    title: "怎样提升团队协作效率？",
    lastMessage: "请问有什么好的团队协作工具推荐吗？",
    updatedAt: new Date(),
  },
  {
    id: "2",
    title: "旅行规划咨询",
    lastMessage: "请问有什么推荐的景点吗？",
    updatedAt: new Date(),
  },
  {
    id: "3",
    title: "天气查询",
    lastMessage: "明天北京会下雨吗？",
    updatedAt: new Date(),
  },
]);

// 事件处理
const createNewChat = () => {
  console.log("创建新对话");
};

const openPersonalLibrary = () => {
  console.log("打开个人知识库");
};

const openSharedLibrary = () => {
  console.log("打开共享知识库");
};

const openFeedback = () => {
  console.log("打开反馈页面");
};

const switchChat = (chatId: string) => {
  currentChatId.value = chatId;
  console.log("切换到聊天:", chatId);
};
</script>

<style lang="less" scoped>
.chat-list {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

  .app-header {
    padding: 24px 20px 16px;
    flex-shrink: 0;

    .app-title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: #1f2329;
      line-height: 1.2;
    }
  }

  .menu-section {
    flex-shrink: 0;
    padding: 0 12px;

    .menu-item {
      display: flex;
      align-items: center;
      padding: 10px 12px;
      margin-bottom: 4px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
      color: #4e5969;
      font-size: 14px;
      position: relative;

      &:hover {
        background-color: #f5f7fa;
        color: #1f2329;
      }

      &.active {
        background-color: #e8f3ff;
        color: #165dff;
        font-weight: 500;
      }

      .menu-icon {
        margin-right: 12px;
        font-size: 16px;
        flex-shrink: 0;
      }

      .expand-icon {
        margin-left: auto;
        font-size: 12px;
        color: #86909c;
        flex-shrink: 0;
      }

      &.feedback {
        margin-top: 8px;
        padding-top: 12px;
        border-top: 1px solid #f2f3f5;
        color: #86909c;
        font-size: 13px;

        &:hover {
          background-color: #f5f7fa;
          color: #4e5969;
        }
      }
    }
  }

  .history-section {
    flex: 1;
    padding: 16px 12px 12px;
    display: flex;
    flex-direction: column;
    min-height: 0;

    .section-title {
      font-size: 12px;
      color: #86909c;
      font-weight: 500;
      margin-bottom: 8px;
      padding: 0 8px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .history-list {
      flex: 1;
      overflow-y: auto;
      padding-right: 4px;

      &::-webkit-scrollbar {
        width: 4px;
      }

      &::-webkit-scrollbar-track {
        background: transparent;
      }

      &::-webkit-scrollbar-thumb {
        background: #e5e6eb;
        border-radius: 2px;

        &:hover {
          background: #d9d9d9;
        }
      }

      .history-item {
        padding: 10px 12px;
        margin-bottom: 2px;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.2s ease;
        color: #4e5969;

        &:hover {
          background-color: #f5f7fa;
          color: #1f2329;
        }

        &.active {
          background-color: #e8f3ff;
          color: #165dff;
        }

        .chat-title {
          font-size: 14px;
          font-weight: 400;
          line-height: 1.4;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }

  .bottom-section {
    flex-shrink: 0;
    padding: 0 12px 20px;
  }
}
</style>
