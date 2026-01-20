<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

const data = ref<any>({});

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    modalApi.close();
  },
  onOpenChange: (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init || {};
    } else {
      data.value = {};
    }
  },
});

const formatOptions = ref([
  { description: '原始文件', key: 'url', label: '源文件' },
  { description: 'SQ 无损格式', key: 'url_flac', label: '无损' },
  { description: 'HQ 极高品质', key: 'url_mp3_higher', label: '极高' },
  { description: '标准品质', key: 'url_mp3_normal', label: '标准' },
]);
</script>
<template>
  <Modal destroy-on-close title="音视频预览" class="w-[800px]">
    <div class="audio-preview-container">
      <div
        v-for="option in formatOptions"
        :key="option.key"
        class="preview-item"
      >
        <div class="preview-header">
          <div class="preview-title">
            <span class="title-label">{{ option.label }}</span>
            <span class="title-desc">{{ option.description }}</span>
          </div>
        </div>
        <div class="preview-content">
          <template v-if="data?.sound_type === 1">
            <audio
              v-if="data?.info?.[option.key]"
              :src="data.info[option.key]"
              class="w-full"
              controls
            ></audio>
            <div v-else class="empty-preview">暂无此格式</div>
          </template>
          <template v-else-if="data?.sound_type">
            <video
              v-if="data?.info?.[option.key]"
              :src="data.info[option.key]"
              class="h-48 w-full"
              controls
            ></video>
            <div v-else class="empty-preview">暂无此格式</div>
          </template>
          <div v-else class="empty-preview">加载中...</div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<style scoped lang="less">
.audio-preview-container {
  padding: 16px 0;
}

.preview-item {
  margin-bottom: 24px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  overflow: hidden;

  &:last-child {
    margin-bottom: 0;
  }
}

.preview-header {
  padding: 12px 16px;
  background-color: #fafafa;
  border-bottom: 1px solid #e8e8e8;
}

.preview-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-label {
  font-size: 16px;
  font-weight: 500;
  color: #262626;
}

.title-desc {
  font-size: 12px;
  color: #8c8c8c;
}

.preview-content {
  padding: 16px;
  background-color: #fff;
}

.empty-preview {
  padding: 40px;
  text-align: center;
  color: #8c8c8c;
  font-size: 14px;
  background-color: #fafafa;
  border-radius: 4px;
}
</style>
