export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'title',
    label: '书单标题',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 2 },
      ],
    },
    fieldName: 'is_rec',
    label: '是否推荐',
  },
];
