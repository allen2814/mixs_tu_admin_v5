<script lang="ts" setup>
import { ref } from 'vue';

import { useAppConfig } from '@vben/hooks';

import { Button, message, Progress, Upload } from 'ant-design-vue';

import { uploadFileApi } from '#/api';
import { UploadContentFile } from '#/views/common/upload';

import { urlHash } from '../regx';
import { UploadResultStatus } from './typing';
import { getMediaDuration } from './upload-utils';
import { uploadApiByItem } from './uploadStorage';

interface Props {
  accept?: string | undefined;
  fileList: [
    {
      [x: string]: string;
      name: string;
      url: string;
    },
  ];
  formApi?: any;
  isUpdate?: boolean;
  onFileChange?: (file: any) => void;
  params?: any;
  path: string;
  service: boolean;
  size?: number;
}
const {
  fileList,
  isUpdate,
  onFileChange,
  params = {},
  path,
  service,
} = defineProps<Props>();

const emit = defineEmits(['change', 'onFileChange']);

const { oss } = useAppConfig(import.meta.env, import.meta.env.PROD);

const newFileList = ref<any>(
  fileList?.map((item) => ({
    name: item.name || urlHash(item.url).filename,
    url: item.url,
  })),
);

const isUpdateFile = ref<boolean>(!isUpdate);

const uploadProgress = ref<number>(0);
async function customRequest(info: any) {
  isUpdateFile.value = true;
  try {
    if (service) {
      const res = await uploadFileApi({ file: info.file, ...params }, path);
      uploadProgress.value = 100;
      info.status = UploadResultStatus.SUCCESS;
      info.response = res;
      const content = `${oss}${res?.url}`;
      emit('change', content);
      message.success('上传成功');
      info.onSuccess!(res.success);
      return;
    }
    const res = await uploadApiByItem(info, path, uploadProgress);
    const url = `${oss}/${res?.item?.response?.url}`;
    if (res.success) {
      message.success('上传成功');
      info.onSuccess!(res.success);
      emit('change', url);
      if (onFileChange) {
        onFileChange?.(info.file);
      }
    }
  } catch {
    info.onError!('上传失败');
  }
}

const beforeUpload = async (file: any) => {
  const isGetDuration =
    file.type.startsWith('audio/') || file.type.startsWith('video/');
  let duration = 0;
  if (isGetDuration) {
    duration = await getMediaDuration(file);
    emit('change', duration);
  }
};

const handleRemove = () => {
  newFileList.value = [];
  emit('change', undefined);
  uploadProgress.value = 0;
};
</script>

<template>
  <Upload
    :before-upload="beforeUpload"
    :max-count="1"
    :accept="Array.isArray(accept) ? accept.join(',') : accept"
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
        <span style="color: #fc5531">{{ file.name ?? '文件' }}</span>
        <div class="flex items-center justify-between">
          <Progress
            :stroke-color="{
              '0%': '#108ee9',
              '100%': '#87d068',
            }"
            :percent="uploadProgress"
            status="active"
            v-if="isUpdateFile"
          />
          <div>
            <Button
              type="link"
              @click="handleRemove()"
              v-if="uploadProgress === 100 || newFileList.length > 0"
            >
              删除
            </Button>
          </div>
        </div>
      </div>
    </template>
    <UploadContentFile />
  </Upload>
</template>
