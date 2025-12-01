<script lang="ts" setup>
import type { DistributionWithdrawInfo } from '../typings';

import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateDistributionWithdrawApi } from '#/api';

const data = ref<any>({});

const actualAmount = ref(0);
const accountType = ref<number | undefined>(undefined);
const submitting = ref(false);

// 根据打款方式动态计算标题
const modalTitle = computed(() => {
  return accountType.value === 1 ? '支付宝打款' : '银行卡打款';
});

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
        component: h('span', { style: 'display: none' }),
        dependencies: {
          show: false,
          triggerFields: [],
        },
        fieldName: '_account_type',
      },
      {
        component: h('span'),
        dependencies: {
          if(values) {
            return values._account_type !== 1; // 银行卡显示
          },
          triggerFields: ['_account_type'],
        },
        fieldName: 'bank_name',
        label: '银行',
        renderComponentContent: (formValues) => ({
          default: () => formValues.bank_name,
        }),
      },
      {
        component: h('span'),
        dependencies: {
          if(values) {
            return values._account_type !== 1; // 银行卡显示
          },
          triggerFields: ['_account_type'],
        },
        fieldName: 'bank_account_number',
        label: '银行卡',
        renderComponentContent: (formValues) => ({
          default: () => formValues.bank_account_number,
        }),
      },
      {
        component: h('span'),
        dependencies: {
          if(values) {
            return values._account_type !== 1; // 银行卡显示
          },
          triggerFields: ['_account_type'],
        },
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
        dependencies: {
          if(values) {
            return values._account_type === 1; // 支付宝显示
          },
          triggerFields: ['_account_type'],
        },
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

// 确认打款的函数
const handleConfirm = async () => {
  const isValid = await validate();
  if (isValid.valid) {
    const formData = (await getValues()) as DistributionWithdrawInfo;
    try {
      submitting.value = true;
      await updateDistributionWithdrawApi(formData, data.value?.row?.apply_id);
      message.success('操作成功');
      modalApi.close();
    } catch (error) {
      message.error('操作失败');
      console.error(error);
    } finally {
      submitting.value = false;
      data.value.reload?.();
    }
  }
};

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: handleConfirm,
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      accountType.value = init.row?.account_type;
      const actualAmount =
        Number(init.row.apply_amount) / 100 -
        Number(init.row.fee) / 100 -
        Number(init.row.tax) / 100;
      setValues({
        ...init.row?.account,
        ...init.row?.real,
        _account_type: init.row?.account_type,
        actual_amount: actualAmount,
        apply_amount: Number(init.row.apply_amount) / 100,
        fee: init.row.fee ? Number(init.row.fee) / 100 : undefined,
        tax: init.row.tax ? Number(init.row.tax) / 100 : undefined,
      });
    }
  },
});
</script>
<template>
  <Modal destroy-on-close :title="modalTitle">
    <BaseForm class="mt-2" />
    <template #footer>
      <Button :disabled="submitting" @click="modalApi.onCancel()">取消</Button>
      <Popconfirm
        v-if="accountType === 1"
        cancel-text="取消"
        ok-text="确认"
        title="支付宝打款会直接进行系统汇款，无法取消和退款，请谨慎操作！"
        @confirm="handleConfirm"
      >
        <Button :loading="submitting" type="primary">确认</Button>
      </Popconfirm>
      <Button
        v-else
        :loading="submitting"
        type="primary"
        @click="handleConfirm"
      >
        确认
      </Button>
    </template>
  </Modal>
</template>
