import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'album_sound_comment_library_id',
    title: 'ID',
  },
  {
    field: 'content',
    title: '内容',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
