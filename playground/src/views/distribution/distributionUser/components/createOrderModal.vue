<script lang="ts" setup>
import type { DistributionUsedInfo } from '../../distributionUsed/typings';

import type { AppRuleInfo } from '#/views/app/appRule/typings';

import { h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn, useThrottleFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createDistributionOrderApi,
  getAppRulesListApi,
  getDistributionUsedListApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const rule_id = ref('');
const ruleList = ref<AppRuleInfo[]>([]);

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
        component: 'Input',
        componentProps: {
          disabled: true,
          placeholder: '系统自动生成',
        },
        fieldName: 'user_id',
        label: '下单用户ID',
      },
      {
        component: 'Input',
        componentProps: {
          allowClear: true,
          disabled: true,
        },
        fieldName: 'spread_user_id',
        label: '达人ID',
        rules: 'required',
      },
      {
        component: 'ApiSelect',
        componentProps: () => {
          return {
            afterFetch: (data: { items: AppRuleInfo[] }) => {
              // 定义排序顺序：3, 4, 2, 1, 5
              const sortOrder = [3, 4, 2, 1, 5];
              // 对数据进行排序
              const sortedItems = (data?.items || []).sort((a, b) => {
                const indexA = sortOrder.indexOf(a.children_type);
                const indexB = sortOrder.indexOf(b.children_type);
                // 如果找不到，排在最后
                const finalIndexA = indexA === -1 ? sortOrder.length : indexA;
                const finalIndexB = indexB === -1 ? sortOrder.length : indexB;
                return finalIndexA - finalIndexB;
              });
              // 保存完整的规则列表数据
              ruleList.value = sortedItems;
              return sortedItems.map((item: AppRuleInfo) => ({
                label: h('span', [
                  item.desc,
                  '————————',
                  h(
                    'span',
                    { style: { color: '#000', fontWeight: 'bold' } },
                    `${item.money}元`,
                  ),
                ]),
                value: String(item.id),
              }));
            },
            allowClear: true,
            api: getAppRulesListApi,
            filterOption: false,
            notFoundContent: fetching.value ? undefined : null,
            onChange: (value: string) => {
              if (value) {
                const selectedRule = ruleList.value.find(
                  (rule) => String(rule.id) === value,
                );
                if (selectedRule && selectedRule.money) {
                  setFieldValue('money', selectedRule.money);
                }
              } else {
                setFieldValue('money', undefined);
              }
            },
            onClear: useDebounceFn(() => {
              rule_id.value = '';
              setFieldValue('money', undefined);
            }, 500),
            params: {
              os: 1, // 默认使用 Android，可以根据需要调整
            },
          };
        },
        fieldName: 'rule_id',
        label: '充值规则',
        renderComponentContent: () => {
          return {
            notFoundContent: fetching.value ? h(Spin) : undefined,
          };
        },
        rules: 'required',
      },
      {
        component: 'InputNumber',
        componentProps: {
          addonAfter: '元',
          disabled: true,
          min: 0,
          placeholder: '请输入金额',
          precision: 2,
        },
        fieldName: 'money',
        label: '金额',
        rules: 'required',
      },
      {
        component: 'DatePicker',
        componentProps: () => {
          return {
            showTime: {
              format: 'HH:mm:ss',
            },
            valueFormat: 'YYYY-MM-DD HH:mm:ss',
          };
        },
        fieldName: 'pay_time',
        label: '支付时间',
        rules: 'required',
      },
      // {
      //   component: 'ApiSelect',
      //   componentProps: () => {
      //     return {
      //       afterFetch: (data: { items: DistributionUsedInfo[] }) => {
      //         return data?.items?.map((item: DistributionUsedInfo) => ({
      //           label: item.alias.alias_name,
      //           value: String(item.alias_id),
      //         }));
      //       },
      //       api: getDistributionUsedListApi,
      //       params: {
      //         spread_id: data.value.row?.id,
      //       },
      //     };
      //   },
      //   fieldName: 'alias_id',
      //   label: '推广别名id',
      // },
      {
        component: 'ApiSelect',
        componentProps: () => {
          return {
            afterFetch: (data: { items: DistributionUsedInfo[] }) => {
              return data?.items?.map((item: DistributionUsedInfo) => ({
                label: `${item.alias.alias_name} - ${item.alias.product_name} - ${item.alias.type_name}`,
                value: item.alias_id,
              }));
            },
            api: getDistributionUsedListApi,
            filterOption: false,
            notFoundContent: fetching.value ? undefined : null,
            params: {
              user_id: data.value.row?.id,
            },
          };
        },
        fieldName: 'alias_id',
        label: '推广别名id',
        renderComponentContent: () => {
          return {
            notFoundContent: fetching.value ? h(Spin) : undefined,
          };
        },
      },
      {
        component: 'Textarea',
        componentProps: {
          allowClear: true,
          autoSize: { maxRows: 3, minRows: 2 },
          showCount: true,
        },
        fieldName: 'remark',
        label: '备注',
      },
    ],
    showDefaultActions: false,
    wrapperClass: 'grid-cols-1',
  });

// 确认按钮处理函数
const handleConfirm = async () => {
  const isValid = await validate();
  if (isValid.valid) {
    const formData = await getValues();
    try {
      await createDistributionOrderApi({
        ...formData,
        money: Number(formData.money) * 100,
      });
      message.success('创建订单成功');
      modalApi.close();
      data.value.reload?.();
    } catch (error) {
      console.error(error);
      message.error('创建订单失败');
    }
  }
};

// 使用节流函数，5秒内只能点击一次
const throttledHandleConfirm = useThrottleFn(handleConfirm, 5000);

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    modalApi.close();
  },
  onConfirm: throttledHandleConfirm,
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init || {};
      setValues({
        spread_user_id: data.value.row?.id,
      });
    }
  },
  showConfirmButton: true,
});
</script>
<template>
  <Modal destroy-on-close title="创建订单" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
