import { getAppRingtoneCategoryListApi } from '#/api';

export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '名称',
  },
  {
    component: 'Input',
    fieldName: 'author',
    label: '作者名',
  },
  {
    component: 'ApiSelect',
    componentProps: {
      afterFetch: (list: any[]) => {
        const items = Array.isArray(list) ? list : ((list as any)?.items ?? []);
        return items.map((item: any) => ({
          label: item.name,
          value: item.id,
        }));
      },
      allowClear: true,
      api: getAppRingtoneCategoryListApi,
    },
    fieldName: 'category_id',
    label: '分类',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '启用', value: '1' },
        { label: '禁用', value: '0' },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
];
