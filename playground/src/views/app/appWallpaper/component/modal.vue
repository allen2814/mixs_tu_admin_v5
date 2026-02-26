<script lang="ts" setup>
import type { AppWallpaperFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAppWallpaperApi,
  getAppWallpaperCategoryListApi,
  updateAppWallpaperApi,
} from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<Record<string, any>>({});
const imageList = computed(() => {
  const { row } = data.value;
  return row?.image_url ? [{ url: row.image_url }] : [];
});
const thumbnailList = computed(() => {
  const { row } = data.value;
  return row?.thumbnail_url ? [{ url: row.thumbnail_url }] : [];
});

// 壁纸图片上传：onFileChange 获取分辨率宽高、文件格式后填入表单（模仿音频获取时长、大小、格式）
const handleImageFileChange = (
  _file: File,
  info: { format: string; height: number; width: number },
  setValues: (v: any) => void,
) => {
  setValues({
    file_format: info.format,
    resolution_height: info.height,
    resolution_width: info.width,
  });
};

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'ApiSelect',
      componentProps: {
        afterFetch: (list: any[]) => {
          const items = Array.isArray(list)
            ? list
            : ((list as any)?.items ?? []);
          return items.map((item: any) => ({
            label: item.name,
            value: item.id,
          }));
        },
        api: getAppWallpaperCategoryListApi,
        labelField: 'name',
        valueField: 'id',
      },
      fieldName: 'category_id',
      label: '关联分类',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '名称',
      rules: 'required',
    },
    {
      component: 'Textarea',
      fieldName: 'description',
      label: '壁纸描述',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'image_url',
        fileList: imageList,
        onFileChange: (
          file: File,
          info: { format: string; height: number; width: number },
        ) => handleImageFileChange(file, info, setValues),
        path: 'manage/app/wallpaper',
        size: 10,
        title: '壁纸图片',
      },
      disabledOnChangeListener: false,
      fieldName: 'image_url',
      label: '图片地址',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'thumbnail_url',
        fileList: thumbnailList,
        path: 'manage/app/wallpaper/thumbnail',
        size: 2,
        title: '缩略图',
      },
      disabledOnChangeListener: false,
      fieldName: 'thumbnail_url',
      label: '缩略图地址',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 0,
      fieldName: 'likes_count',
      label: '点赞数',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 0,
      fieldName: 'resolution_width',
      label: '分辨率宽',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 0,
      fieldName: 'resolution_height',
      label: '分辨率高',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'file_format',
      label: '文件格式',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 0,
      fieldName: 'sort_order',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
  ],
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as AppWallpaperFormData;
      try {
        await (data.value.isUpdate
          ? updateAppWallpaperApi(formData, data.value.row?.id)
          : createAppWallpaperApi(formData));
        message.success('操作成功');
        modalApi.close();
      } catch (error) {
        console.error(error);
      } finally {
        data.value.reload?.();
      }
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      if (init.isUpdate) {
        setValues({ ...init.row });
      }
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑壁纸' : '新增壁纸';
});
</script>

<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
