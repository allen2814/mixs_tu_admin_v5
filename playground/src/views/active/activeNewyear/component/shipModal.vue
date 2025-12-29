<script lang="ts" setup>
import type { NewYearOrderInfo } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateOrderApi } from '#/api';

const data = ref<{
  reload?: () => void;
  row?: NewYearOrderInfo;
}>({});

const shippingInfo = computed(() => {
  const row = data.value.row;
  if (!row) return null;
  return {
    address: row.address || '',
    detail_address: row.detail_address || '',
    receiver: row.receiver || '',
    receiver_phone: row.receiver_phone || '',
  };
});

const copyShippingAddress = () => {
  const info = shippingInfo.value;
  if (!info) return;
  const addressText = `收货人:${info.receiver}\n手机号:${info.receiver_phone}\n所在地区:${info.address}\n详细地址:${info.detail_address}`;

  // 检查是否支持 Clipboard API
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(addressText)
      .then(() => {
        message.success('已复制到剪切板');
      })
      .catch(() => {
        // 如果 Clipboard API 失败，使用备用方法
        fallbackCopyTextToClipboard(addressText);
      });
  } else {
    // 使用备用复制方法
    fallbackCopyTextToClipboard(addressText);
  }
};

// 备用复制方法
const fallbackCopyTextToClipboard = (text: string) => {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  document.body.append(textArea);
  textArea.focus();
  textArea.select();

  try {
    const successful = document.execCommand('copy');
    if (successful) {
      message.success('已复制到剪切板');
    } else {
      message.error('复制失败，请手动复制');
    }
  } catch {
    message.error('复制失败，请手动复制');
  } finally {
    textArea.remove();
  }
};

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
        placeholder: '请粘贴真实快递单号',
      },
      fieldName: 'logistics_sn',
      label: '物流单号',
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
      const formData = (await getValues()) as NewYearOrderInfo;
      try {
        await updateOrderApi({
          ...formData,
          id: data.value.row?.id || 0,
          status: 2,
        });
        message.success('发货成功');
        data.value.reload?.();
        modalApi.close();
      } catch {
        message.error('发货失败');
      }
    }
  },
  onOpenChange: (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      if (init.row) {
        setValues({
          logistics_sn: init.row.logistics_sn || '',
        });
      }
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="发货信息" class="w-1/3">
    <div class="mt-4">
      <div v-if="shippingInfo" class="mb-4 ml-10">
        <div class="mb-2">
          <span class="font-semibold">收货人：</span>
          <span>{{ shippingInfo.receiver }}</span>
        </div>
        <div class="mb-2">
          <span class="font-semibold">手机号：</span>
          <span>{{ shippingInfo.receiver_phone }}</span>
        </div>
        <div class="mb-2">
          <span class="font-semibold">所在地区：</span>
          <span>
            <span>{{ shippingInfo.address }}</span>
          </span>
        </div>
        <div class="mb-2">
          <span class="font-semibold">详细地址：</span>
          <span>{{ shippingInfo.detail_address }}</span>
        </div>
        <Button class="mt-2" type="primary" @click="copyShippingAddress">
          复制发货地址
        </Button>
      </div>
      <BaseForm />
    </div>
  </Modal>
</template>
