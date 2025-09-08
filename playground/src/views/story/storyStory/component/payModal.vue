<script lang="ts" setup>
import type { StoryInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateStoryPayApi } from '#/api';

const data = ref<any>({});
const actualAmount = ref(0);

const [BaseForm, { getValues, setFieldValue, setValues, validate }] =
  useVbenForm({
    commonConfig: {
      componentProps: {
        class: 'w-4/5',
      },
    },
    layout: 'horizontal',
    schema: [
      {
        component: 'InputNumber',
        componentProps: (values: any) => ({
          min: 0,
          onChange: (value: number) => {
            const handling_fee = Number(values.handling_fee) || 0;
            const tax = Number(values.tax) || 0;
            actualAmount.value = value - handling_fee - tax;
            setFieldValue('actual_amount', actualAmount.value);
          },
        }),
        fieldName: 'money',
        label: '打款金额',
        rules: 'required',
      },
      {
        component: 'InputNumber',
        componentProps: (values: any) => ({
          addonAfter: '元',
          min: 0,
          onChange: (value: number) => {
            const money = Number(values.money) || 0;
            const tax = Number(values.tax) || 0;
            actualAmount.value = money - value - tax;
            setFieldValue('actual_amount', actualAmount.value);
          },
          placeholder: '请输入金额',
          precision: 2,
        }),
        fieldName: 'handling_fee',
        label: '手续费',
        rules: 'required',
      },
      {
        component: 'InputNumber',
        componentProps: (values: any) => ({
          addonAfter: '元',
          min: 0,
          onChange: (value: number) => {
            const money = Number(values.money) || 0;
            const handling_fee = Number(values.handling_fee) || 0;
            actualAmount.value = money - handling_fee - value;
            setFieldValue('actual_amount', actualAmount.value);
          },
          placeholder: '请输入金额',
          precision: 2,
        }),
        fieldName: 'tax',
        label: '个人扣税',
        rules: 'required',
      },
      {
        component: 'InputNumber',
        componentProps: {
          min: 0,
        },
        fieldName: 'actual_amount',
        label: '实际到账金额',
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
        await updateStoryPayApi(formData);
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
  <Modal destroy-on-close title="打款编辑" class="w-[30%]">
    <BaseForm class="mt-2">
      <template #actual_amount>
        <span>{{ actualAmount || '' }}</span>
      </template>
    </BaseForm>
  </Modal>
</template>
