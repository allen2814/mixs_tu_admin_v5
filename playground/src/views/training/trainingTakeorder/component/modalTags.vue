<script lang="ts" setup>
import type { TrainingTakeorderInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createTrainingTagsApi, updateTrainingTagsApi } from '#/api';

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
      },
      fieldName: 'tag_name',
      label: '标签名称',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '不显示', value: 0 },
          { label: '显示', value: 1 },
        ],
      },
      fieldName: 'status',
      label: '是否显示',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      fieldName: 'sort',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'created_by',
      label: '创建者',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'updated_by',
      label: '更新者',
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
      const formData = (await getValues()) as TrainingTakeorderInfo;
      formData.audio_order_id = data.value?.audio_order_id;
      try {
        data.value.isUpdate
          ? updateTrainingTagsApi({ ...formData, id: data.value.row?.id })
          : createTrainingTagsApi(formData);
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
  showConfirmButton: true,
});
</script>
<template>
  <Modal destroy-on-close title="创建标签" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
