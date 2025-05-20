export const filterSchema = [
  {
    component: 'InputNumber',
    fieldName: 'user_id',
    label: '用户ID',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '微信', value: 1 },
        { label: '微信扫码', value: 2 },
        { label: '支付宝', value: 3 },
        { label: '苹果内购', value: 4 },
      ],
    },
    fieldName: 'pay_type',
    label: '支付渠道',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '胡萝卜', value: 1 },
        { label: '包月', value: 2 },
        { label: '连续包月', value: 3 },
        { label: '包年', value: 4 },
        { label: '天', value: 5 },
      ],
    },
    fieldName: 'charge_type_rule',
    label: '充值类型',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: 'IOS', value: 2 },
        { label: 'Android', value: 1 },
      ],
    },
    fieldName: 'category_id',
    label: '支付平台',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '已支付', value: 1 },
        { label: '未支付', value: 0 },
      ],
    },
    fieldName: 'status',
    label: '订单状态',
  },
];
