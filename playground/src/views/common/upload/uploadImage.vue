<script lang="ts" setup>
import { ref } from 'vue';

import { useAppConfig } from '@vben/hooks';

import { message, Upload } from 'ant-design-vue';

import { UploadContentImage } from '#/views/common/upload';

import { useUpload } from './upload-custom-cover';
import { getImageDimensions } from './upload-utils';
import { uploadApiByItem } from './uploadStorage';

export interface ImageFileInfo {
  format: string;
  height: number;
  size: number;
  width: number;
}

interface Props {
  aspectRatio?: string;
  fileList: {
    [x: string]: [
      {
        [x: string]: string;
      },
    ];
  };
  formApi?: any;
  height?: number;
  onFileChange?: (file: File, info: ImageFileInfo) => void;
  path: string;
  size?: number;
  title?: string;
  type?: string;
  width?: number;
}
const {
  aspectRatio,
  fileList,
  height,
  onFileChange,
  path,
  size,
  title,
  type,
  width,
} = defineProps<Props>();
const emit = defineEmits(['change']);

const { oss } = useAppConfig(import.meta.env, import.meta.env.PROD);

const newFileList = ref<any>(fileList);
const beforeUpload = async (file: File) => {
  await useUpload(file, {
    aspectRatio,
    height,
    size,
    width,
  });
  if (onFileChange && file.type.startsWith('image/')) {
    try {
      const { height: h, width: w } = await getImageDimensions(file);
      const format = (file.name.split('.').pop() || '').toLowerCase();
      onFileChange(file, {
        format,
        height: h,
        size: file.size,
        width: w,
      });
    } catch {
      // 获取尺寸失败时已在上传工具中提示
    }
  }
};
async function customRequest(info: any) {
  try {
    if (type) {
      info.propstype = type;
    }
    const res = await uploadApiByItem(info, path);
    const url = `${oss}/${res?.item?.response?.url}`;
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
};
</script>
<template>
  <Tooltip :title="title">
    <Upload
      :before-upload="beforeUpload"
      :custom-request="customRequest"
      :max-count="1"
      accept="image/*"
      list-type="picture-card"
      v-bind="$attrs"
      v-model:file-list="newFileList"
      @remove="handleRemove"
    >
      <UploadContentImage />
    </Upload>
  </Tooltip>
</template>
