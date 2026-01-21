import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '专辑名称',
  },
  {
    cellRender: {
      name: 'CellImage',
    },
    field: 'img',
    title: '封面',
  },
  {
    field: 'intro',
    title: '简介',
    width: '30%',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'published_at',
    title: '发布时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
