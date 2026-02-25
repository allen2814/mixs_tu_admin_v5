export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '分类名称',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '启用', value: '1' },
        { label: '禁用', value: '0' },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
];
