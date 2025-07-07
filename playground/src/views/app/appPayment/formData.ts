export const filterSchema = [
  {
    component: 'Select',
    componentProps: {
      filterable: true,
      options: [
        { label: '全部', value: 'all' },
        { label: 'VIP', value: 'vip' },
        { label: 'SVIP', value: 'svip' },
      ],
    },
    defaultValue: 'all',
    fieldName: 'type',
    label: '类型',
  },
];
