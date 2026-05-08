<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Spin } from 'ant-design-vue';

const data = ref<any>({});

const lrcContent = ref('');
const lrcLoading = ref(false);
const lrcError = ref('');

function resetSubtitleState() {
  lrcContent.value = '';
  lrcError.value = '';
  lrcLoading.value = false;
}

async function loadLrc(url: string) {
  const trimmed = (url || '').trim();
  if (!trimmed || !trimmed.toLowerCase().endsWith('.lrc')) {
    resetSubtitleState();
    return;
  }
  lrcLoading.value = true;
  lrcError.value = '';
  lrcContent.value = '';
  try {
    const response = await fetch(trimmed);
    lrcContent.value = await response.text();
  } catch {
    lrcError.value = '加载字幕失败';
  } finally {
    lrcLoading.value = false;
  }
}

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    modalApi.close();
  },
  onOpenChange: (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init || {};
      const lrcUrl = init?.info?.lrc_url ?? init?.lrc_url ?? '';
      loadLrc(lrcUrl);
    } else {
      data.value = {};
      resetSubtitleState();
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
              class="preview-media preview-media--audio w-full"
              controls
            ></audio>
            <div v-else class="empty-preview">暂无此格式</div>
          </template>
          <template v-else-if="data?.sound_type">
            <video
              v-if="data?.info?.[option.key]"
              :src="data.info[option.key]"
              class="preview-media preview-media--video w-full"
              controls
            ></video>
            <div v-else class="empty-preview">暂无此格式</div>
          </template>
          <div v-else class="empty-preview">加载中...</div>
        </div>
      </div>
      <div class="subtitle-panel">
        <div class="preview-header">
          <div class="preview-title">
            <span class="title-label">字幕</span>
            <span class="title-desc">LRC 预览</span>
          </div>
        </div>
        <div
          class="subtitle-panel__body"
          :class="{
            'subtitle-panel__body--center':
              lrcLoading ||
              !!lrcError ||
              (!lrcContent && !lrcLoading && !lrcError),
          }"
        >
          <div v-if="lrcLoading" class="subtitle-panel__spin">
            <Spin />
          </div>
          <div v-else-if="lrcError" class="subtitle-panel__placeholder">
            {{ lrcError }}
          </div>
          <pre v-else-if="lrcContent" class="subtitle-panel__pre">{{
            lrcContent
          }}</pre>
          <div v-else class="subtitle-panel__placeholder">暂无字幕文件</div>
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

/* 与视频行一致：加载中 / 音频 / 视频 / 占位 高度不变，避免整块列表下移 */
.preview-content {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 224px;
  padding: 16px;
  background-color: #fff;
}

.preview-media--video {
  flex-shrink: 0;
  height: 192px;
  max-height: 192px;
  object-fit: contain;
  background: #000;
}

.preview-media--audio {
  flex-shrink: 0;
  width: 100%;
}

.empty-preview {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-height: 0;
  color: #8c8c8c;
  font-size: 14px;
  background-color: #fafafa;
  border-radius: 4px;
}

.subtitle-panel {
  margin-top: 24px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  overflow: hidden;
}

/* 固定高度，仅内部滚动，避免字幕区随内容变高把下面顶下去 */
.subtitle-panel__body {
  box-sizing: border-box;
  height: 220px;
  padding: 12px 16px;
  overflow-x: hidden;
  overflow-y: auto;
  background-color: #fff;
}

.subtitle-panel__body--center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.subtitle-panel__spin {
  display: flex;
  align-items: center;
  justify-content: center;
}

.subtitle-panel__pre {
  display: block;
  width: 100%;
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: monospace;
  font-size: 13px;
  line-height: 1.5;
}

.subtitle-panel__placeholder {
  margin: 0;
  color: #8c8c8c;
  font-size: 14px;
  text-align: center;
}
</style>
