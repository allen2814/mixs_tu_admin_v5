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
    field: 'create_time',
    title: '创建时间',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
