export const filterSchema = [
  {
    component: 'InputNumber',
    fieldName: 'user_id',
    label: '用户ID',
  },
  {
    component: 'Input',
    fieldName: 'transaction_id',
    label: '提现单号',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '支付宝', value: 1 },
        { label: '银行卡', value: 2 },
      ],
    },
    fieldName: 'account_type',
    label: '到账方式',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '待审核', value: 0 },
        { label: '提现成功', value: 1 },
        { label: '提现失败', value: 2 },
        { label: '已取消', value: 3 },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
];
