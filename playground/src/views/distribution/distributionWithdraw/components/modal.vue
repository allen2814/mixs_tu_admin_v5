<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';

const data = ref<any>({});

const [BaseForm] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      fieldName: 'real_name',
      label: '真实姓名',
    },
    {
      component: 'Input',
      fieldName: 'id_card_number',
      label: '身份证号',
    },
    {
      component: 'Input',
      fieldName: 'signed_mobile',
      label: '认证手机',
    },
    {
      component: 'Input',
      fieldName: 'bank_account_number',
      label: '银行卡',
    },
    {
      component: 'Input',
      fieldName: 'bank_name',
      label: '银行名称',
    },
    {
      component: 'Input',
      fieldName: 'sub_bank_name',
      label: '所属地',
    },
    {
      component: 'Input',
      fieldName: 'alipay',
      label: '支付宝',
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
    data.value.reload?.();
    modalApi.close();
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
  <Modal destroy-on-close title="实名信息">
    <BaseForm class="mt-2">
      <template #real_name>
        <span>{{ data.real_name }}</span>
      </template>
    </BaseForm>
  </Modal>
</template>
