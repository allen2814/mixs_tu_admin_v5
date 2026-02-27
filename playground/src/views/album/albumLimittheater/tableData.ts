import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'album_names',
    slots: { default: 'album_names' },
    title: '剧集名',
  },
  {
    field: 'start_date',
    title: '开始时间',
  },
  {
    field: 'end_date',
    title: '失效时间',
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
] as VxeGridProps['columns'];
