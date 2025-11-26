<template>
  <a-layout class="desktop-layout">
    <!-- 左侧聊天列表 -->
    <a-layout-sider
      class="chat-sidebar"
      :width="320"
      :collapsed="sidebarCollapsed"
      :collapsible="true"
      breakpoint="lg"
      @collapse="onSidebarCollapse"
    >
      <ChatList />
    </a-layout-sider>

    <!-- 对话区域 -->
    <a-layout-content class="chat-main">
      <ChatWindow />
    </a-layout-content>
  </a-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ChatList from '../Chat/ChatList.vue'
import ChatWindow from '../Chat/ChatWindow.vue'

// 响应式状态
const sidebarCollapsed = ref(false)

// 事件处理
const onSidebarCollapse = (collapsed: boolean) => {
  sidebarCollapsed.value = collapsed
}
</script>

<style lang="less" scoped>
.desktop-layout {
  height: 100vh;
  background: var(--color-bg-2);

  .chat-sidebar {
    height: 100vh;
    background: var(--color-bg-1);
    border-right: 1px solid var(--color-border-2);
    overflow: hidden;

    :deep(.arco-layout-sider-trigger) {
      border-right: 1px solid var(--color-border-2);
    }
  }

  .chat-main {
    height: 100vh;
    background: var(--color-bg-2);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
}
</style>