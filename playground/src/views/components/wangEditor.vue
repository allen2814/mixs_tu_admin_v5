<script setup lang="ts">
import { onBeforeUnmount, ref, shallowRef } from 'vue';

import { Editor, Toolbar } from '@wangeditor/editor-for-vue';

import '@wangeditor/editor/dist/css/style.css';

const emit = defineEmits(['blur', 'change']);
// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef();
const valueHtml = ref('');

const handleCreated = (editor: any) => {
  editorRef.value = editor;
};

const handleChange = (_editor: any) => {
  emit('change', valueHtml.value);
};

onBeforeUnmount(() => {
  const editor = editorRef.value;
  if (editor === null) return;
  editor.destroy();
});

const toolbarConfig = {
  // 排除上传视频功能，可添加其他排除项
  excludeKeys: ['uploadVideo'],
};

const editorConfig = {
  MENU_CONF: {
    uploadImage: {
      fieldName: 'file',
      server: '/api/upload',
    },
  },
  placeholder: '请输入内容...',
};
</script>

<template>
  <div style="border: 1px solid #ccc">
    <Toolbar
      style="border-bottom: 1px solid #ccc"
      :editor="editorRef"
      :default-config="toolbarConfig"
      mode="default"
    />
    <Editor
      style="height: 300px; overflow-y: hidden"
      v-model="valueHtml"
      :default-config="editorConfig"
      mode="default"
      @on-created="handleCreated"
      @on-change="handleChange"
    />
  </div>
</template>

<style lang="scss" scoped>
.w-e-text-container {
  min-height: 500px !important;
}
</style>
