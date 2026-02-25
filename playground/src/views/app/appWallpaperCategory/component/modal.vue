<script lang="ts" setup>
import type { AppWallpaperCategoryFormData } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAppWallpaperCategoryApi,
  updateAppWallpaperCategoryApi,
} from '#/api';

const data = ref<Record<string, any>>({});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      fieldName: 'name',
      label: '名称',
      rules: 'required',
    },
    {
      component: 'Textarea',
      fieldName: 'description',
      label: '描述',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 0,
      fieldName: 'sort_order',
      label: '排序',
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
      const formData = (await getValues()) as AppWallpaperCategoryFormData;
      try {
        await (data.value.isUpdate
          ? updateAppWallpaperCategoryApi(formData, data.value.row?.id)
          : createAppWallpaperCategoryApi(formData));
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
  return isUpdate ? '编辑壁纸分类' : '新增壁纸分类';
});
</script>

<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
