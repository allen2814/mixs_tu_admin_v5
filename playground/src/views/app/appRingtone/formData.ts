export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '名称',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '启用', value: '1' },
        { label: '不启用', value: '0' },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
];
