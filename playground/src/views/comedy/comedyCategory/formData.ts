export const COMEDY_CATEGORY_TYPE_OPTIONS = [
  { label: '主题分类', value: 1 },
  { label: '设定分类', value: 2 },
  { label: '背景分类', value: 3 },
];

/** 筛选（分类类型由顶部 Tab 固定，不再下拉选择） */
export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '分类 ID',
    },
    fieldName: 'id',
    label: '分类 ID',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '分类名称',
    },
    fieldName: 'name',
    label: '分类名称',
  },
];
