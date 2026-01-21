import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '角色名称',
  },
  {
    field: 'code',
    title: '角色值',
  },
  {
    field: 'sort',
    title: '排序',
    width: 50,
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'remark',
    title: '备注',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
