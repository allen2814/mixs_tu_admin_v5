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
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 7, minRows: 4 },
        placeholder: '不通过时需记录原因',
      },
      dependencies: {
        rules(values) {
          if (values.review === 2) {
            return 'required';
          }
          return null;
        },
        triggerFields: ['review'],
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
