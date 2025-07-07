export const filterSchema = [
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '安卓', value: 1 },
        { label: '苹果', value: 2 },
        { label: '鸿蒙', value: 3 },
      ],
    },
    fieldName: 'os',
    label: '系统',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '充值', value: 1 },
        { label: '包月', value: 2 },
      ],
    },
    fieldName: 'recharge_type',
    label: '类型',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '充值-胡萝卜', value: 1 },
        { label: '充值-金萝卜', value: 2 },
        { label: '剧集包月-VIP', value: 3 },
        { label: '包月-SVIP', value: 4 },
        { label: '小说包月vip', value: 5 },
      ],
    },
    fieldName: 'children_type',
    label: '子类型',
  },
];
