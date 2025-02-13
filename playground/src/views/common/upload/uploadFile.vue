<script lang="ts" setup>
import { ref } from 'vue';

import { useAppConfig } from '@vben/hooks';

import { Button, message, Progress, Upload } from 'ant-design-vue';

import { UploadContentFile } from '#/views/common/upload';

import { uploadApiByItem } from './uploadStorage';

interface Props {
  aspectRatio?: string | undefined;
  fileList: {
    [x: string]: [
      {
        [x: string]: string;
      },
    ];
  };
  formApi?: any;
  isUpdate?: boolean;
  path: string;
  size?: number;
}
const { fileList, isUpdate, path } = defineProps<Props>();

const emit = defineEmits(['change']);

const { oss } = useAppConfig(import.meta.env, import.meta.env.PROD);

const newFileList = ref<any>(fileList);

const uploadProgress = ref<number>(isUpdate ? 100 : 0);
async function customRequest(info: any) {
  try {
    const res = await uploadApiByItem(info, path, uploadProgress);
    const url = `${oss}${res?.item?.response?.url}`;
    if (res.success) {
      message.success('上传成功');
      info.onSuccess!(res.success);
      emit('change', url);
    }
  } catch {
    info.onError!('上传失败');
  }
}

const handleRemove = () => {
  newFileList.value = [];
  emit('change', '');
  uploadProgress.value = 0;
};
</script>

<template>
  <Upload
    :max-count="1"
    :accept="Array.isArray(aspectRatio) ? aspectRatio.join(',') : aspectRatio"
    v-bind="$attrs"
    v-model:file-list="newFileList"
    @remove="handleRemove"
    :progress="{
      strokeWidth: 2,
      showInfo: true,
    }"
    :custom-request="customRequest"
  >
    <template #itemRender="{ file }">
      <div class="pt-1">
        <span>{{ file.name }}</span>
        <div class="flex items-center justify-between">
          <Progress
            :stroke-color="{
              '0%': '#108ee9',
              '100%': '#87d068',
            }"
            :percent="uploadProgress"
            status="active"
          />
          <div>
            <Button type="link" @click="handleRemove()"> 删除 </Button>
          </div>
        </div>
      </div>
    </template>
    <UploadContentFile />
  </Upload>
</template>
