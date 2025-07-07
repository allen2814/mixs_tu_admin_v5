import type { BaseFormComponentType, VbenFormProps } from '@vben/common-ui';

export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '名称',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: 'SVIP',
          value: 1,
        },
        {
          label: 'VIP',
          value: 2,
        },
      ],
    },
    fieldName: 'type',
    label: '卡类型',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '未兑换',
          value: '1',
        },
        {
          label: '已兑换',
          value: '2',
        },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
  {
    component: 'Input',
    fieldName: 'channel',
    label: '渠道',
  },
];

export const schemas: VbenFormProps<BaseFormComponentType> = {
  schema: [
    {
      component: 'Input',
      componentProps: {
        maxlength: 50,
      },
      fieldName: 'name',
      label: '名称',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: 'SVIP',
            value: 1,
          },
          {
            label: 'VIP',
            value: 2,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'type',
      label: '卡类型',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        maxlength: 20,
      },
      fieldName: 'channel',
      label: '渠道',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'expire_date',
      label: '到期日期',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        max: 1200,
        min: 1,
      },
      fieldName: 'days',
      label: '会员天数',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        max: 1000,
        min: 1,
      },
      fieldName: 'total',
      label: '生成总数',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      fieldName: 'price',
      label: '实际销售金额',
      rules: 'required',
    },
  ],
};

export const updateSchemas: VbenFormProps<BaseFormComponentType> = {
  schema: [
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: '有效',
            value: '1',
          },
          {
            label: '无效',
            value: '2',
          },
        ],
      },
      fieldName: 'is_effective',
      label: '是否有效',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: '未兑换',
            value: '1',
          },
          {
            label: '已兑换',
            value: '2',
          },
        ],
      },
      fieldName: 'status',
      label: '状态',
    },
  ],
};
