<script lang="ts" setup>
import type { UploadFile } from 'ant-design-vue';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, message, Upload } from 'ant-design-vue';

import { importChaptersApi } from '#/api';

const data = ref<any>({});
const fileList = ref<UploadFile[]>([]);
const uploading = ref(false);

const handleUpload = async () => {
  if (fileList.value.length === 0) {
    message.warning('请选择要上传的文件');
    return;
  }

  const file = fileList.value[0]?.originFileObj;
  if (!file) {
    message.warning('文件不存在');
    return;
  }

  // 检查文件类型
  const fileExtension = file.name.split('.').pop()?.toLowerCase();
  if (fileExtension !== 'docx' && fileExtension !== 'doc') {
    message.warning('只支持上传 docx 或 doc 格式的文件');
    return;
  }

  uploading.value = true;
  try {
    const story_id = data.value.row?.user_story_id;
    await importChaptersApi(file, story_id);
    message.success('上传成功');
    fileList.value = [];
    modalApi.close();
    data.value.reload?.();
  } catch (error) {
    console.error(error);
    message.error('上传失败');
  } finally {
    uploading.value = false;
  }
};

const beforeUpload = (file: File) => {
  const fileExtension = file.name.split('.').pop()?.toLowerCase();
  const isValidType = fileExtension === 'docx' || fileExtension === 'doc';
  if (!isValidType) {
    message.error('只支持上传 docx 或 doc 格式的文件');
    return false;
  }
  return false; // 阻止自动上传
};

const handleChange = (info: any) => {
  fileList.value = info.fileList;
};

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    fileList.value = [];
    modalApi.close();
  },
  onConfirm: handleUpload,
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      fileList.value = [];
    }
  },
});
</script>
<template>
  <Modal
    destroy-on-close
    title="批量上传小说"
    class="w-[40%]"
    :confirm-loading="uploading"
  >
    <div class="flex justify-center">
      <div>
        <div class="mb-4">
          <p class="mb-2 text-gray-600">支持上传 docx、doc 格式的文件</p>
          <p class="text-gray-500">
            故事ID: {{ data.row?.user_story_id || '未指定' }}
          </p>
        </div>
        <Upload
          v-model:file-list="fileList"
          :before-upload="beforeUpload"
          :max-count="1"
          accept=".docx,.doc"
          @change="handleChange"
        >
          <Button type="primary" :disabled="uploading">选择文件</Button>
        </Upload>
      </div>
    </div>
  </Modal>
</template>
