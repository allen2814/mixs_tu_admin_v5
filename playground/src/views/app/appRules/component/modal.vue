<script lang="ts" setup>
import type { AppRulesInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAppRulesApi, updateAppRulesApi } from '#/api';

const data = ref<any>();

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
      fieldName: 'title',
      label: '名称',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '安卓',
            value: 1,
          },
          {
            label: '苹果',
            value: 2,
          },
          {
            label: '鸿蒙',
            value: 3,
          },
        ],
      },
      fieldName: 'os',
      label: '系统',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入支付代号',
      },
      dependencies: {
        show(values) {
          return values.os === 2;
        },
        triggerFields: ['os'],
      },
      fieldName: 'code',
      label: '支付代号',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '充值',
            value: 1,
          },
          {
            label: '包月',
            value: 2,
          },
        ],
      },
      fieldName: 'recharge_type',
      label: '类型',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: (values) => {
        return {
          options: [
            {
              label: '充值-胡萝卜',
              value: 1,
            },
            {
              label: '充值-金萝卜',
              value: 2,
            },
            {
              label: '包月-广播剧VIP',
              value: 3,
            },
            {
              label: '包月-SVIP',
              value: 4,
            },
            {
              label: '包月-小说VIP',
              value: 5,
            },
          ].filter((item) => {
            if (values.recharge_type === 1) {
              return item.value === 1 || item.value === 2;
            }
            return item.value === 3 || item.value === 4 || item.value === 5;
          }),
        };
      },
      dependencies: {
        show(values) {
          return values.recharge_type;
        },
        triggerFields: ['recharge_type'],
      },
      fieldName: 'children_type',
      label: '子类型',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '是',
            value: 1,
          },
          {
            label: '否',
            value: 2,
          },
        ],
      },
      dependencies: {
        show(values) {
          return values.os !== 2 && values.recharge_type === 2;
        },
        triggerFields: ['os', 'recharge_type'],
      },
      fieldName: 'is_recharge',
      label: '是否连续包月',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        precision: 2,
      },
      dependencies: {
        show(values) {
          return values.is_recharge === 1;
        },
        triggerFields: ['is_recharge'],
      },
      fieldName: 'renewal_price',
      label: '续签价格/元',
      rules: 'required',
      suffix: '元',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 1,
        precision: 2,
      },
      fieldName: 'money',
      label: '支付价/元',
      rules: 'required',
      suffix: '元',
    },
    {
      component: 'InputNumber',
      dependencies: {
        show(values) {
          return values.recharge_type === 1;
        },
        triggerFields: ['recharge_type'],
      },
      fieldName: 'type_num',
      label: '充值数量',
      rules: 'required',
      suffix: '个',
    },
    {
      component: 'InputNumber',
      dependencies: {
        show(values) {
          return values.recharge_type === 2;
        },
        triggerFields: ['recharge_type'],
      },
      fieldName: 'type_num',
      label: '包月数',
      rules: 'required',
      suffix: '天',
    },
    {
      component: 'Textarea',
      componentProps: {
        autosize: {
          maxRows: 8,
          minRows: 4,
        },
        maxlength: 50,
        showCount: true,
      },
      fieldName: 'desc',
      label: '描述',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        precision: 2,
      },
      fieldName: 'original_price',
      label: '原价/元',
      suffix: '元',
    },
    {
      component: 'Input',
      fieldName: 'icon',
      label: '角标图地址',
    },
    {
      component: 'InputNumber',
      fieldName: 'give_egold',
      label: '赠送胡萝卜数',
    },
    {
      component: 'InputNumber',
      fieldName: 'give_golden_turnip',
      label: '赠送金萝卜',
    },
    {
      component: 'InputNumber',
      fieldName: 'give_vip_days',
      label: '赠送VIP天数',
    },
    {
      component: 'InputNumber',
      fieldName: 'give_svip_days',
      label: '赠送SVIP天数',
    },
    {
      component: 'InputNumber',
      fieldName: 'give_novel_vip_days',
      label: '赠送小说VIP天数',
    },
    {
      component: 'Textarea',
      componentProps: {
        autosize: {
          maxRows: 8,
          minRows: 4,
        },
        placeholder: '请输入用户ID，多个用户ID用英文逗号分隔,最多1000个',
      },
      dependencies: {
        show(values) {
          return values.receiver_type === 'user';
        },
        triggerFields: ['receiver_type'],
      },
      fieldName: 'receiver_ids',
      label: '用户ID',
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
      const formData = (await getValues()) as AppRulesInfo;
      try {
        await (data.value.isUpdate
          ? updateAppRulesApi(formData, data.value.row?.id)
          : createAppRulesApi(formData));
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
      if (init.isUpdate) {
        setValues({
          ...init.row,
        });
      }
    }
  },
});
</script>
<template>
  <Modal title="充值规则" class="w-[50%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
