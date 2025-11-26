<script setup lang="ts">
import DesktopLayout from '@/components/Layout/DesktopLayout.vue'
</script>

<template>
  <DesktopLayout />
</template>

<style>
/* 导入Arco Design基础样式 */
@import '@arco-design/web-vue/dist/arco.css';

/* 导入自定义样式 */
@import '@/styles/responsive.less';

/* 全局变量 */
:root {
  --app-primary-color: #165dff;
  --app-success-color: #00b42a;
  --app-warning-color: #ff7d00;
  --app-error-color: #f53f3f;
}

/* 暗色主题变量 */
[arco-theme='dark'] {
  --app-primary-color: #4a9eff;
  --app-success-color: #34c759;
  --app-warning-color: #ff9f0a;
  --app-error-color: #ff6b6b;
}

/* 平滑过渡 */
* {
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

/* 滚动条优化 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: var(--color-bg-1);
}

::-webkit-scrollbar-thumb {
  background: var(--color-border-3);
  border-radius: 3px;

  &:hover {
    background: var(--color-border-4);
  }
}

/* 选择文本样式 */
::selection {
  background-color: var(--color-primary-light-1);
  color: var(--color-text-1);
}
</style>
