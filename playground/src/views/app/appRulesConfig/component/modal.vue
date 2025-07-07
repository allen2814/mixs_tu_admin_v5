<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { putAppRulesTemplateStatusApi } from '#/api';

const data = ref<any>();

const [BaseForm, { getValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['date', ['effective_date', 'invalid_date'], 'YYYY-MM-DD HH:mm:ss'],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '立即启用',
            value: 1,
          },
          {
            label: '定时启用',
            value: 2,
          },
        ],
      },
      fieldName: 'time_type',
      label: '启用方式',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        showTime: true,
      },
      dependencies: {
        show: (e: Partial<any>) => {
          return e.time_type === 2;
        },
        triggerFields: ['time_type'],
      },
      fieldName: 'date',
      label: '生效时间',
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
      try {
        const formData = await getValues();
        await putAppRulesTemplateStatusApi(
          Number(data.value.configId),
          formData,
        );
        data.value.reload?.();
        message.success('模板切换成功');
        modalApi.close();
      } catch (error) {
        console.error(error);
        message.error('模板切换失败');
      } finally {
        data.value.reload?.();
      }
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
    }
  },
});
</script>
<template>
  <Modal title="切换模板" class="w-[30%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
