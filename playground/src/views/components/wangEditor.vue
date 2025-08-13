<script setup lang="ts">
import { onBeforeUnmount, ref, shallowRef } from 'vue';

import { useAppConfig } from '@vben/hooks';

import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
import { message } from 'ant-design-vue';

import { uploadApiByItem } from '#/views/common/upload/uploadStorage';

import '@wangeditor/editor/dist/css/style.css';

const { path = 'story/notice/image' } = defineProps<{
  path?: string;
}>();

const emit = defineEmits(['blur', 'change']);

const { oss } = useAppConfig(import.meta.env, import.meta.env.PROD);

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
      async customUpload(file: File, insertFn: any) {
        try {
          const res = await uploadApiByItem({ file }, `${path}`);
          const url = `${oss}/${res?.item?.response?.url}`;
          if (res.success) {
            message.success('上传成功');
            insertFn(url, '富文本图片');
          }
        } catch {
          message.error('上传失败');
        }
      },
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
