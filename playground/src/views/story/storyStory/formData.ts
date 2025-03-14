export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'search_key',
    label: '文章名',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'author_name',
    label: '作者',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'is_vip',
    label: 'VIP',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '发布', value: 1 },
        { label: '下架', value: 0 },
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
        {
          label: '推广',
          value: 1,
        },
        {
          label: '不推广',
          value: 2,
        },
      ],
      placeholder: '请选择',
    },
    fieldName: 'spread_status',
    label: '是否推广',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'is_hot',
    label: '热门',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'ahead',
    label: '抢先',
  },
];
