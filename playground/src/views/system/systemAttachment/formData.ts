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
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        {
          label: 'h5/home',
          value: 'h5/home',
        },
        {
          label: 'h5/tabbar',
          value: 'h5/tabbar',
        },
        {
          label: 'h5/my',
          value: 'h5/my',
        },
        {
          label: 'h5/signIn',
          value: 'h5/signIn',
        },
        {
          label: 'h5/play',
          value: 'h5/play',
        },
        {
          label: 'h5/albumDetail',
          value: 'h5/albumDetail',
        },
        {
          label: 'h5/rank',
          value: 'h5/rank',
        },
        {
          label: 'h5/timeAndNew',
          value: 'h5/timeAndNew',
        },
        {
          label: 'h5/free',
          value: 'h5/free',
        },
        {
          label: 'h5/index',
          value: 'h5/index',
        },
        {
          label: 'h5/search',
          value: 'h5/search',
        },
        {
          label: 'h5/member/popup',
          value: 'h5/member/popup',
        },
        {
          label: 'h5/member',
          value: 'h5/member',
        },
        {
          label: 'h5/recharge',
          value: 'h5/recharge',
        },
        {
          label: 'h5/feed',
          value: 'h5/feed',
        },
        {
          label: 'h5/dressUp',
          value: 'h5/dressUp',
        },
        {
          label: 'h5/anniversary2x',
          value: 'h5/anniversary2x',
        },
      ],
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
