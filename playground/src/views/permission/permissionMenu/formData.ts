export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'menuName',
    label: '菜单名称',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '启用', value: '0' },
        { label: '停用', value: '1' },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
];
