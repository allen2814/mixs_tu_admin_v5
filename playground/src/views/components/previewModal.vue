<script setup lang="ts">
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

const frameSrc = ref<string>('');
const lrcContent = ref<string>('');

// 处理转码后的URL，使其更加健壮
const processUrl = (url: string): string => {
  if (!url || typeof url !== 'string') {
    return '';
  }

  // 处理空字符串的情况
  if (url === '""' || url === "''") {
    return '';
  }

  // 处理被转码的URL
  let processedUrl = url;

  // 移除开头和结尾的引号
  if (
    (processedUrl.startsWith('"') && processedUrl.endsWith('"')) ||
    (processedUrl.startsWith("'") && processedUrl.endsWith("'"))
  ) {
    processedUrl = processedUrl.slice(1, -1);
  }

  // 处理转义的反斜杠
  processedUrl = processedUrl.replaceAll(String.raw`\/`, '/');

  // 处理转义的引号
  processedUrl = processedUrl.replaceAll(String.raw`\"`, '"');
  processedUrl = processedUrl.replaceAll(String.raw`\'`, "'");

  return processedUrl;
};

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      const rawFrameSrc = init?.frameSrc;

      // 处理URL
      frameSrc.value = processUrl(rawFrameSrc);

      if (frameSrc.value && frameSrc.value.endsWith('.lrc')) {
        try {
          const response = await fetch(frameSrc.value);
          lrcContent.value = await response.text();
        } catch (error) {
          console.error('Failed to load LRC file:', error);
          lrcContent.value = '加载字幕文件失败';
        }
      }
    }
  },
});
</script>

<template>
  <Modal destroy-on-close title="预览" class="h-full w-1/2">
    <div v-if="frameSrc.endsWith('.lrc')" class="lrc-content">
      <pre>{{ lrcContent }}</pre>
    </div>
    <div v-else-if="!frameSrc" class="empty-content">
      <p>暂无预览内容</p>
    </div>
    <iframe v-else :src="frameSrc" class="iframe__main"></iframe>
  </Modal>
</template>

<style lang="less" scoped>
.iframe__main {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 0;
}

.lrc-content {
  padding: 20px;
  height: 100%;
  overflow-y: auto;
  white-space: pre-wrap;
  font-family: monospace;
  line-height: 1.5;
}

.empty-content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #999;
  font-size: 16px;
}
</style>
