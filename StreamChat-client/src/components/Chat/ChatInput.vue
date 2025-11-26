<template>
  <div class="chat-input-wrapper">
    <!-- 输入框 -->
    <el-input
      :model-value="text"
      @update:model-value="handleInput"
      type="textarea"
      :autosize="{ minRows: 1, maxRows: 4 }"
      placeholder="发消息或输入 / 选择技能"
      class="chat-textarea"
      @keydown.enter.prevent="handleEnter"
      resize="none"
    />

    <!-- 右侧工具按钮 -->
    <div class="right-icons">
      <el-button circle :icon="Microphone" text />
      <el-button circle type="primary" @click="send">
        <el-icon><Top /></el-icon>
      </el-button>
    </div>
  </div>
  <!-- </div> -->
</template>

<script setup>
import { Microphone, Top, MoreFilled } from "@element-plus/icons-vue";

import { ref, watch } from "vue";

// 定义 props
const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
});

// 定义事件
const emit = defineEmits(["update:modelValue", "send"]);

const text = ref(props.modelValue);

// 监听 modelValue 变化
watch(
  () => props.modelValue,
  (newValue) => {
    text.value = newValue;
  }
);

const send = () => {
  if (!text.value.trim()) return;
  emit("send", text.value.trim());
};

const handleInput = (value) => {
  emit("update:modelValue", value);
};

const handleEnter = (event) => {
  if (!event.shiftKey) {
    // 非 Shift+Enter 时发送消息
    send();
  }
};
</script>

<style scoped>
.chat-input-wrapper {
  width: 35%;
  min-height: 110px;
  padding: 10px;
  border-radius: 15px;
  border: 1px solid #dcdfe6;
  background: #ffffff;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.toolbar {
  margin-bottom: 10px;
  display: flex;
  gap: 10px;
}

.tool-btn {
  display: flex;
  align-items: center;
  gap: 6px;
}

.input-area {
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
  border: 1px solid #dcdfe6;
  border-radius: 12px;
  padding: 8px;
}

.right-icons {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
}

.chat-textarea {
  flex: 1;
  /* margin: 0 5px; */
}

/* Element Plus 输入框样式覆盖 */
.chat-textarea :deep(.el-textarea__inner) {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding: 0px !important;
  font-size: 15px;
  line-height: 1.5;
  resize: none;
}

.chat-textarea :deep(.el-textarea__inner):focus {
  box-shadow: none !important;
}

/* Element Plus 按钮样式调整 */
.right-icons .el-button {
  width: 32px;
  height: 32px;
  border: none;
}

.right-icons .el-button.is-text {
  color: #606266;
}

.right-icons .el-button.is-text:hover {
  color: #409eff;
  background-color: #ecf5ff;
}

.right-icons .el-button--primary {
  background-color: #409eff;
  border-color: #409eff;
}

.right-icons .el-button--primary:hover {
  background-color: #66b1ff;
  border-color: #66b1ff;
}
</style>
