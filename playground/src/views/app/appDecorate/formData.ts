export const filterSchema = [
  {
    component: 'InputNumber',
    fieldName: 'id',
    label: '装扮ID',
  },
  {
    component: 'Input',
    fieldName: 'name',
    label: '装扮名称',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '身份铭牌', value: 1 },
        { label: '头像框', value: 2 },
      ],
      placeholder: '请选择',
    },
    fieldName: 'dress_type',
    label: '装扮类型',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '上架', value: 1 },
        { label: '下架', value: 0 },
        { label: '已过期', value: 2 },
      ],
      placeholder: '请选择',
    },
    fieldName: 'status',
    label: '状态',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '永久', value: 1 },
        { label: '固定有效期', value: 2 },
        { label: '相对有效期', value: 3 },
      ],
      placeholder: '请选择',
    },
    fieldName: 'valid_type',
    label: '有效期类型',
  },
];
