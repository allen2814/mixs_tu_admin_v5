<script lang="ts" setup>
import type { ShortVideoTagInfo } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createShortVideoTagApi, updateShortVideoTagApi } from '#/api';

const data = ref<any>({});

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
      componentProps: {
        allowClear: true,
        maxLength: 20,
        showCount: true,
      },
      fieldName: 'name',
      label: '标签名',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        class: 'w-full',
        min: 1,
      },
      defaultValue: 1,
      fieldName: 'tag_type',
      label: '类型',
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
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '用户', value: 1 },
          { label: '后台', value: 2 },
        ],
      },
      defaultValue: 2,
      fieldName: 'create_source',
      label: '来源',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        class: 'w-full',
        min: 0,
      },
      defaultValue: 0,
      fieldName: 'sort_order',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        maxLength: 100,
        showCount: true,
      },
      fieldName: 'content',
      label: '描述',
    },
    {
      component: 'Switch',
      componentProps: {
        checkedChildren: '是',
        checkedValue: 1,
        class: 'w-auto',
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      defaultValue: 0,
      fieldName: 'is_top',
      label: '是否置顶',
    },
    {
      component: 'ColorPicker',
      fieldName: 'background',
      label: '背景颜色',
    },
    {
      component: 'ColorPicker',
      fieldName: 'color',
      label: '字体颜色',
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
      const formData = (await getValues()) as ShortVideoTagInfo;
      try {
        await (data.value.isUpdate
          ? updateShortVideoTagApi(formData, data.value.row?.id)
          : createShortVideoTagApi(formData));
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
        setValues(init.row);
      }
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑标签' : '创建标签';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
