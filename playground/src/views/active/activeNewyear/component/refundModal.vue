<script lang="ts" setup>
import type { NewYearOrderInfo } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { updateOrderApi } from '#/api';

const data = ref<{
  reload?: () => void;
  row?: NewYearOrderInfo;
}>({});

const isRefunded = computed(() => {
  return data.value.row?.status === 3;
});

const confirmText = computed(() => {
  return isRefunded.value ? '撤销退款' : '确认退款';
});

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    modalApi.close();
  },
  onConfirm: async () => {
    try {
      if (isRefunded.value) {
        // 撤销退款
        await updateOrderApi({
          id: data.value.row?.id || 0,
          status: 1,
        } as NewYearOrderInfo);
        message.success('撤销退款成功');
      } else {
        // 确认退款
        await updateOrderApi({
          id: data.value.row?.id || 0,
          status: 3,
        } as NewYearOrderInfo);
        message.success('确认退款成功');
      }
      data.value.reload?.();
      modalApi.close();
    } catch {
      message.error('操作失败');
    }
  },
  onOpenChange: (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
    }
  },
});
</script>
<template>
  <Modal
    destroy-on-close
    :confirm-text="confirmText"
    :title="isRefunded ? '撤销退款' : '退款'"
    class="w-1/3"
  >
    <div class="mt-4">
      <div v-if="!isRefunded" class="mb-4">
        <p class="mb-2">申请退款目前需要走线下流程。</p>
        <p class="mb-2">请与财务沟通退款成功后，点击确认退款。</p>
        <p class="mb-2 text-gray-500">(确认退款后，用户订单页会显示为已退款)</p>
        <p class="mb-2">可撤销退款，撤销后可发货。</p>
      </div>
      <div v-else class="mb-4">
        <p class="mb-2">确认撤销退款吗？</p>
        <p class="mb-2 text-gray-500">(撤销后可发货)</p>
      </div>
    </div>
  </Modal>
</template>
