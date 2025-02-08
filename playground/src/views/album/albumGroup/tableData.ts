import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    cellRender: {
      name: 'CellBasicAlbumInfo',
    },
    field: 'name',
    title: '团体名',
  },
  {
    cellRender: {
      name: 'CellImage',
    },
    field: 'cover',
    title: '封面',
  },
  {
    field: 'intro',
    title: '简介',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
