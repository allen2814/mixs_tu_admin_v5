<script lang="ts" setup>
import type { DistributionWithdrawInfo } from '../typings';

import { h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateDistributionWithdrawApi } from '#/api';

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
        component: h('span'),
        fieldName: 'bank_name',
        label: '银行',
        renderComponentContent: (formValues) => ({
          default: () => formValues.bank_name,
        }),
      },
      {
        component: h('span'),
        fieldName: 'bank_account_number',
        label: '银行卡',
        renderComponentContent: (formValues) => ({
          default: () => formValues.bank_account_number,
        }),
      },
      {
        component: h('span'),
        fieldName: 'id_card_number',
        label: '身份证',
        renderComponentContent: (formValues) => ({
          default: () => formValues.id_card_number,
        }),
      },
      {
        component: h('span'),
        fieldName: 'real_name',
        label: '真实姓名',
        renderComponentContent: (formValues) => ({
          default: () => formValues.real_name,
        }),
      },
      {
        component: h('span'),
        fieldName: 'alipay',
        label: '支付宝',
        renderComponentContent: (formValues) => ({
          default: () => formValues.alipay,
        }),
      },
      {
        component: 'InputNumber',
        componentProps: (values: any) => ({
          disabled: true,
          min: 0,
          onChange: (value: number) => {
            const fee = Number(values.fee) || 0;
            const tax = Number(values.tax) || 0;
            actualAmount.value = value - fee - tax;
            setFieldValue('actual_amount', actualAmount.value);
          },
        }),
        fieldName: 'apply_amount',
        label: '申请提现金额',
        rules: 'required',
      },
      {
        component: 'InputNumber',
        componentProps: (values: any) => ({
          addonAfter: '元',
          min: 0,
          onChange: (value: number) => {
            const applyAmount = Number(values.apply_amount) || 0;
            const tax = Number(values.tax) || 0;
            actualAmount.value = applyAmount - value - tax;
            setFieldValue('actual_amount', actualAmount.value);
          },
          placeholder: '请输入金额',
          precision: 2,
        }),
        fieldName: 'fee',
        label: '手续费',
        rules: 'required',
      },
      {
        component: 'InputNumber',
        componentProps: (values: any) => ({
          addonAfter: '元',
          min: 0,
          onChange: (value: number) => {
            const applyAmount = Number(values.apply_amount) || 0;
            const fee = Number(values.fee) || 0;
            actualAmount.value = applyAmount - fee - value;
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
          disabled: true,
          min: 0,
        },
        fieldName: 'actual_amount',
        label: '实际到账金额',
        rules: 'required',
      },
      {
        component: 'RadioGroup',
        componentProps: {
          options: [
            {
              label: '确认打款',
              value: 1,
            },
            {
              label: '拒绝打款',
              value: 2,
            },
          ],
        },
        fieldName: 'status',
        rules: 'required',
      },
      {
        component: 'Textarea',
        componentProps: {
          autoSize: { max: 100, maxRows: 7, minRows: 4 },
          placeholder: '拒绝打款时需记录原因',
        },
        dependencies: {
          rules(values) {
            if (values.status === 2) {
              return 'required';
            }
            return null;
          },
          triggerFields: ['status'],
        },
        fieldName: 'review_remark',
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
      const formData = (await getValues()) as DistributionWithdrawInfo;
      try {
        await updateDistributionWithdrawApi(
          formData,
          data.value?.row?.apply_id,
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
      actualAmount.value =
        Number(init.row.apply_amount) / 100 -
        Number(init.row.fee) / 100 -
        Number(init.row.tax) / 100;
      setValues({
        ...init.row?.account,
        ...init.row?.real,
        actual_amount: actualAmount.value,
        apply_amount: Number(init.row.apply_amount) / 100,
        fee: Number(init.row.fee) / 100,
        tax: Number(init.row.tax) / 100,
      });
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="打款">
    <BaseForm class="mt-2">
      <!-- <template #actual_amount>
        <span>{{ actualAmount || '' }}</span>
      </template> -->
    </BaseForm>
  </Modal>
</template>
