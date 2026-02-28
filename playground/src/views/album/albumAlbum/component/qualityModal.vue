<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';
import { downloadFileFromUrl } from '@vben/utils';

import { message } from 'ant-design-vue';

const data = ref<any>({});
const selectedQuality = ref<string>('');

const qualityOptions = ref([
  { description: '最高音质，文件较大', label: '无损 (SQ)', value: 'flac' },
  { description: '高音质，文件适中', label: '极高 (HQ)', value: 'higher' },
  { description: '标准音质，文件较小', label: '标准', value: 'normal' },
]);

const selectQuality = (quality: string) => {
  selectedQuality.value = quality;
};

/** 地址后缀为 m3u8 时不可下载 */
function isM3u8Url(url: string): boolean {
  try {
    const pathname = new URL(url, window.location.origin).pathname;
    return pathname.toLowerCase().endsWith('.m3u8');
  } catch {
    return url.toLowerCase().endsWith('.m3u8');
  }
}

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    modalApi.close();
  },
  onConfirm: async () => {
    if (!selectedQuality.value) {
      message.error('请选择下载品质');
      return;
    }

    const quality = selectedQuality.value;
    const qualityUrls = data.value.qualityUrls;
    const fileName = data.value.fileName;

    let downloadUrl = '';
    if (quality === 'flac' && qualityUrls.url_flac) {
      downloadUrl = qualityUrls.url_flac;
    } else if (quality === 'higher' && qualityUrls.url_mp3_higher) {
      downloadUrl = qualityUrls.url_mp3_higher;
    } else if (quality === 'normal' && qualityUrls.url_mp3_normal) {
      downloadUrl = qualityUrls.url_mp3_normal;
    }

    if (!downloadUrl) {
      message.error('所选品质暂不可用');
      return;
    }

    if (isM3u8Url(downloadUrl)) {
      message.error('m3u8 流媒体地址不支持下载');
      return;
    }

    try {
      await downloadFileFromUrl({
        fileName,
        source: downloadUrl,
      });
      message.success('下载成功');
      modalApi.close();
    } catch (error) {
      console.error('Download failed:', error);
      message.error(`下载失败: ${(error as Error).message}`);
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;

      // 设置默认选择第一个可用的品质
      const { url_flac, url_mp3_higher, url_mp3_normal } =
        init.qualityUrls || {};
      if (url_flac) {
        selectedQuality.value = 'flac';
      } else if (url_mp3_higher) {
        selectedQuality.value = 'higher';
      } else if (url_mp3_normal) {
        selectedQuality.value = 'normal';
      }
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="选择下载品质" class="w-[400px]">
    <div class="quality-selection">
      <div class="quality-options">
        <div
          v-for="option in qualityOptions"
          :key="option.value"
          class="quality-option"
          :class="{ active: selectedQuality === option.value }"
          @click="selectQuality(option.value)"
        >
          <div class="quality-info">
            <div class="quality-name">{{ option.label }}</div>
            <div class="quality-desc">{{ option.description }}</div>
          </div>
          <div class="quality-check">
            <div v-if="selectedQuality === option.value" class="check-icon">
              ✓
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<style scoped lang="less">
.quality-selection {
  padding: 16px 0;
}

.quality-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.quality-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #1890ff;
    background-color: #f6ffed;
  }

  &.active {
    border-color: #1890ff;
    background-color: #e6f7ff;
  }
}

.quality-info {
  flex: 1;
}

.quality-name {
  font-size: 16px;
  font-weight: 500;
  color: #262626;
  margin-bottom: 4px;
}

.quality-desc {
  font-size: 14px;
  color: #8c8c8c;
}

.quality-check {
  color: #1890ff;
  font-size: 16px;
}

.check-icon {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #1890ff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}
</style>
