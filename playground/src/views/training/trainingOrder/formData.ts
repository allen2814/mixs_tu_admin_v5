export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入用户名',
    },
    fieldName: 'user_name',
    label: '用户名',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入订单号',
    },
    fieldName: 'sn',
    label: '订单号',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '待支付',
          value: 0,
        },
        {
          label: '已支付',
          value: 1,
        },
      ],
      placeholder: '请选择订单状态',
    },
    fieldName: 'status',
    label: '订单状态',
  },
];
