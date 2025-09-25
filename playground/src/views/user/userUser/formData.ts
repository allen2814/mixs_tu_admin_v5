export const filterSchema = [
  {
    commentProps: {
      allowClear: true,
    },
    component: 'Input',
    fieldName: 'user_id',
    label: '用户ID',
  },
  {
    commentProps: {
      allowClear: true,
    },
    component: 'Input',
    fieldName: 'nickname',
    label: '昵称',
  },
  {
    commentProps: {
      allowClear: true,
    },
    component: 'Input',
    fieldName: 'name',
    label: '手机号',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '正常', value: 1 },
        { label: '禁言', value: -3 },
      ],
    },
    fieldName: 'status',
    label: '是否禁言',
  },
];
