<script lang="ts" setup>
import type { NewYearOrderInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateOrderApi } from '#/api';

const data = ref<{
  reload?: () => void;
  row?: NewYearOrderInfo;
}>({});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 8, minRows: 4 },
        placeholder: '请输入备注内容 (备注内容仅在后台展示)',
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
      const formData = (await getValues()) as NewYearOrderInfo;
      try {
        await updateOrderApi({
          ...formData,
          id: data.value.row?.id || 0,
        });
        message.success('备注保存成功');
        data.value.reload?.();
        modalApi.close();
      } catch {
        message.error('备注保存失败');
      }
    }
  },
  onOpenChange: (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      if (init.row) {
        setValues({
          remark: init.row.remark || '',
        });
      }
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="备注" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
