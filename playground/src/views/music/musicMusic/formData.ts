export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'audio_name',
    label: '音乐名称',
  },
  {
    component: 'Input',
    fieldName: 'album_name',
    label: '专辑名',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '待发布',
          value: 0,
        },
        {
          label: '已发布',
          value: 1,
        },
        {
          label: '定时发布',
          value: 2,
        },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
];
