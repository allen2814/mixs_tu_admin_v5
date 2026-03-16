<script lang="ts" setup>
import type { StoryInfo } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateStoryContractApi } from '#/api';

const data = ref<any>({});

const [BaseForm, { getValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '通过', value: 2 },
          { label: '不通过', value: 3 },
        ],
      },
      fieldName: 'contract_status',
      label: '审核状态',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '买断', value: 1 },
          { label: '分成', value: 2 },
        ],
      },
      dependencies: {
        rules(values) {
          if (values.contract_status === 2) {
            return 'required';
          }
          return null;
        },
        show(values) {
          return values.contract_status === 2;
        },
        triggerFields: ['contract_status'],
      },
      fieldName: 'type',
      label: '签约类型',
    },
    {
      component: 'InputNumber',
      componentProps: {
        max: 100,
        min: 0,
        placeholder: '请输入分成百分比',
        suffix: '%',
      },
      dependencies: {
        rules(values) {
          if (values.contract_status === 2 && values.type === 2) {
            return 'required';
          }
          return null;
        },
        show(values) {
          return values.contract_status === 2 && values.type === 2;
        },
        triggerFields: ['contract_status', 'type'],
      },
      fieldName: 'proportion',
      label: '分成百分比',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 7, minRows: 4 },
        placeholder: '不通过时需记录原因',
      },
      dependencies: {
        rules(values) {
          if (values.contract_status === 3) {
            return 'required';
          }
          return null;
        },
        triggerFields: ['contract_status'],
      },
      fieldName: 'remark',
      label: '备注',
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
      try {
        await updateStoryContractApi(
          formData,
          data.value?.id,
          data.value?.path,
        );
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
    }
  },
});

const title = computed(() => {
  return data.value?.title || '签约管理';
});
</script>
<template>
  <Modal destroy-on-close :title="title" class="w-[30%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
