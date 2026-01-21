import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'name',
    title: '来源名称',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
