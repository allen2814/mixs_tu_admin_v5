<script setup lang="ts">
import { ref } from 'vue';

import Editor from '@tinymce/tinymce-vue'; // 引入组件
import tinymce from 'tinymce/tinymce';

const emits = defineEmits<{
  (event: 'update:bindHtml', val: string): void; // 富文本内容
}>();
const tinymceHtml = ref<string>('');
const init = {
  branding: false, // //是否禁用“Powered by TinyMCE”
  font_family_formats:
    '微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;宋体=simsun,serif', // 字体选择配置
  font_size_formats: '8px 10px 12px 14px 16px 18px 24px 36px 48px 128px', // 字体大小文本
  height: 300, // 限制高度
  image_dimensions: false, // 禁止操作图片
  language: 'zh-Hans', // 这里名称根据 zh-Hans.js 里面写的名称而定
  menubar: false, // 顶部菜单栏显示
  paste_data_images: false, // 禁止粘贴图片
  plugins: 'link lists image code table wordcount', // 富文本插件
  // 初始化数据
  selector: 'textarea',
  statusbar: false, // 显示下方操作栏
  toolbar:
    'undo redo fontfamily fontsize fontname bold italic underline strikethrough | fontsizeselect | forecolor | alignleft aligncenter alignright', // 菜单栏配置
};

// 双向绑定
watch(
  () => tinymceHtml.value,
  () => {
    emits('update:bindHtml', tinymce.activeEditor!.getContent());
  },
);
</script>
<template>
  <div class="app-container">
    <Editor
      id="tinymce"
      v-model="tinymceHtml"
      :init="init"
      @paste="customPaste($event)"
    />
    <!-- <div v-html="tinymceHtml"></div> -->
  </div>
</template>
