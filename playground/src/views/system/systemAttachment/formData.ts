export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'object_name',
    label: '文件名',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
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
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '如：h5/home',
    },
    fieldName: 'storage_path',
    label: '存储路径',
  },
  {
    component: 'Input',
    fieldName: 'origin_name',
    label: '原文件名',
  },
];
