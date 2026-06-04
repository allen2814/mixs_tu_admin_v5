export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'name',
    label: '标签名',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '启用', value: 1 },
        { label: '禁用', value: 0 },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '用户', value: 1 },
        { label: '后台', value: 2 },
      ],
    },
    fieldName: 'create_source',
    label: '来源',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'is_top',
    label: '是否置顶',
  },
];
