<script lang="ts" setup>
import type { DistributionCheckInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateDistributionCheckApi } from '#/api';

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
          { label: '通过', value: 1 },
          { label: '不通过', value: 2 },
        ],
      },
      fieldName: 'reconciliation_status',
      label: '审核状态',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { max: 100, maxRows: 7, minRows: 4 },
        placeholder: '不通过时需记录原因',
      },
      dependencies: {
        rules(values) {
          if (values.reconciliation_status === 2) {
            return 'required';
          }
          return null;
        },
        triggerFields: ['reconciliation_status'],
      },
      fieldName: 'reconciliation_remark',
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
      const formData = (await getValues()) as DistributionCheckInfo;
      try {
        await updateDistributionCheckApi(formData, data.value?.row?.apply_id);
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
</script>
<template>
  <Modal destroy-on-close title="审核">
    <BaseForm class="mt-2" />
  </Modal>
</template>
