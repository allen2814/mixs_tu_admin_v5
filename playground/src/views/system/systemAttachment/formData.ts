export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'object_name',
    label: '文件名',
  },
  {
    component: 'Input',
    fieldName: 'origin_name',
    label: '原文件名',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: 'h5',
          value: 2,
        },
      ],
    },
    fieldName: 'type',
    label: '类型',
  },
];
