<script setup lang="ts">
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

const frameSrc = ref<string>('');
const lrcContent = ref<string>('');

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      frameSrc.value = init?.frameSrc;
      if (frameSrc.value.endsWith('.lrc')) {
        try {
          const response = await fetch(frameSrc.value);
          lrcContent.value = await response.text();
        } catch (error) {
          console.error('Failed to load LRC file:', error);
          lrcContent.value = '加载歌词文件失败';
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
</style>
