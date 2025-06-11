export const filterSchema = [
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: 'QQ音乐',
          value: 1,
        },
        {
          label: '网易云',
          value: 2,
        },
        {
          label: '腾讯视频',
          value: 3,
        },
      ],
    },
    fieldName: 'card_type',
    label: '卡类型',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '待发送',
          value: 0,
        },
        {
          label: '已发送',
          value: 1,
        },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
];
