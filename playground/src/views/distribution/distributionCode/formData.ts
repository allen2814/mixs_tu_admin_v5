export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '请输入邀请码',
    },
    fieldName: 'invitation_code',
    label: '邀请码',
  },
  {
    component: 'InputNumber',
    componentProps: {
      allowClear: true,
      placeholder: '请输入达人ID',
    },
    fieldName: 'user_id',
    label: '达人ID',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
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
      placeholder: '请选择是否使用',
    },
    fieldName: 'is_use',
    label: '是否使用',
  },
];
