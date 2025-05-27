export const filterSchema = [
  {
    component: 'InputNumber',
    fieldName: 'user_id',
    label: '用户ID',
  },
  {
    component: 'RangePicker',
    fieldName: 'income_date',
    label: '时间',
  },
];

export const drawerFilterSchema = [
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '审核通过',
          value: 1,
        },
        {
          label: '审核中',
          value: 0,
        },
      ],
      placeholder: '请选择',
    },
    defaultValue: 0,
    fieldName: 'status',
    label: '状态',
  },
];
