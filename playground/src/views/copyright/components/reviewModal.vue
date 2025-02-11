<script setup lang="ts">
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

const frameSrc = ref<string>('');
const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      frameSrc.value = init?.row?.copyright_file;
    }
  },
});
</script>

<template>
  <Modal destroy-on-close title="预览" class="h-full w-1/2">
    <iframe :src="frameSrc" class="iframe__main"></iframe>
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
</style>
