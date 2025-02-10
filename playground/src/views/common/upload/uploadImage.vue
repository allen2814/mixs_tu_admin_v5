<script lang="ts" setup>
import { ref } from 'vue';

import { useAppConfig } from '@vben/hooks';

import { message, Upload } from 'ant-design-vue';

import { UploadContentImage } from '#/views/common/upload';

import { useUpload } from './upload-custom-cover';
import { uploadApiByItem } from './uploadStorage';

interface Props {
  aspectRatio?: string;
  filed: string;
  formApi?: any;
  height?: number;
  path: string;
  size?: number;
  width?: number;
}
const {
  aspectRatio,
  filed = '',
  height,
  path,
  size,
  width,
} = defineProps<Props>();

const emit = defineEmits(['change']);

const { oss } = useAppConfig(import.meta.env, import.meta.env.PROD);

const fileList = ref<any>({
  [filed]: [],
});

const beforeUpload = async (file: Blob) => {
  await useUpload(file, {
    aspectRatio,
    height,
    size,
    width,
  });
};
async function customRequest(info: any) {
  try {
    const res = await uploadApiByItem(info, path);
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
  fileList.value = [];
  emit('change', '');
};
</script>
<template>
  <Upload
    :before-upload="beforeUpload"
    :custom-request="customRequest"
    :max-count="1"
    accept="image/*"
    list-type="picture-card"
    v-bind="$attrs"
    v-model:file-list="fileList[filed]"
    @remove="handleRemove"
  >
    <UploadContentImage />
  </Upload>
</template>
