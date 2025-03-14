export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '名称',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      mode: 'multiple',
      options: [
        {
          label: '充值',
          value: '1',
        },
        {
          label: '包月',
          value: '2',
        },
        {
          label: '连续包月',
          value: '3',
        },
        {
          label: '包年',
          value: '4',
        },
        {
          label: '天',
          value: '5',
        },
      ],
      placeholder: '请选择',
    },
    fieldName: 'type_id',
    label: '类型',
  },
];
