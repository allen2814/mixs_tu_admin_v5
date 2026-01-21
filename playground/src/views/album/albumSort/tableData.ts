import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'name',
    title: '分类名称',
  },
  {
    field: 'sort_order',
    title: '排序',
  },
  {
    field: 'intro',
    title: '备注',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
