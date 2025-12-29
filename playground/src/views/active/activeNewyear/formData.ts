import { createDateRangePickerProps, getDateRange } from '#/utils';

export const filterSchema = [
  {
    component: 'RangePicker',
    componentProps: {
      ...createDateRangePickerProps({
        defaultRange: 'last180Days',
        maxDays: 180,
        placeholder: ['开始时间', '结束时间'],
        showTime: true,
      }),
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
    },
    defaultValue: getDateRange('last180Days')?.map((date) =>
      date.format('YYYY-MM-DD HH:mm:ss'),
    ),
    fieldName: 'pay_time',
    label: '订单支付时间',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '请输入商户订单号',
    },
    fieldName: 'sn',
    label: '商户订单号',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '请输入用户ID',
    },
    fieldName: 'user_id',
    label: '用户ID',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '请输入用户手机号',
    },
    fieldName: 'user_phone',
    label: '用户手机号',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        {
          label: '微信',
          value: 1,
        },
        {
          label: '微信扫码',
          value: 2,
        },
        {
          label: '支付宝',
          value: 3,
        },
      ],
      placeholder: '请选择支付方式',
    },
    fieldName: 'pay_type',
    label: '支付方式',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        {
          label: '待支付',
          value: 0,
        },
        {
          label: '待发货',
          value: 1,
        },
        {
          label: '已发货',
          value: 2,
        },
        {
          label: '已退款',
          value: 3,
        },
      ],
      placeholder: '请选择状态',
    },
    fieldName: 'status',
    label: '状态',
  },
];
