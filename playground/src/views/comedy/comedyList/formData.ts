export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '漫剧名称',
    },
    fieldName: 'name',
    label: '漫剧名称',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '漫剧 ID',
    },
    fieldName: 'id',
    label: '漫剧 ID',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '短剧', value: 1 },
        { label: '漫剧', value: 2 },
      ],
      placeholder: '类型',
    },
    fieldName: 'anime_type',
    label: '类型',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '上架', value: 1 },
        { label: '待发布', value: 2 },
        { label: '定时上架中', value: 3 },
      ],
      placeholder: '状态',
    },
    fieldName: 'anime_status',
    label: '状态',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '已完结', value: 1 },
        { label: '连载中', value: 2 },
      ],
      placeholder: '连载状态',
    },
    fieldName: 'serial_status',
    label: '连载状态',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '全一季', value: 1 },
        { label: '多季', value: 2 },
      ],
      placeholder: '系列',
    },
    fieldName: 'series_type',
    label: '系列',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '推广中', value: 1 },
        { label: '未推广', value: 2 },
        { label: '其他', value: 3 },
      ],
      placeholder: '推广状态',
    },
    fieldName: 'spread_status',
    label: '推广状态',
  },
];
