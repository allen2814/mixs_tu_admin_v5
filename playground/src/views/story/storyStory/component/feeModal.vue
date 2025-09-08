<script lang="ts" setup>
import type { StoryInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateStoryFeeApi } from '#/api';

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
      component: 'InputNumber',
      componentProps: {
        min: 0,
        precision: 2,
        step: 0.01,
      },
      fieldName: 'money',
      label: '稿费金额',
      rules: 'required',
      suffix: '元',
    },
    {
      component: 'DatePicker',
      componentProps: {
        format: 'YYYY-MM',
        picker: 'month',
        valueFormat: 'YYYY-MM',
      },
      fieldName: 'date',
      label: '月份',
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
      const formData = (await getValues()) as StoryInfo;
      formData.user_story_id = data.value.row?.user_story_id;
      formData.type = 1;
      try {
        await updateStoryFeeApi(formData);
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
      setValues(init.row);
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="稿费编辑" class="w-[30%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
