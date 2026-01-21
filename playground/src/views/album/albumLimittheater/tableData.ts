import type { AlbumLimittheaterInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const columns = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'album_names',
    slots: {
      default: ({ row }: { row: AlbumLimittheaterInfo }) => {
        if (!Array.isArray(row.album_names)) return h('div', {}, '');
        return h(
          'div',
          { class: 'flex flex-wrap' },
          row.album_names.map((item: string) =>
            h(Tag, { class: 'mr-2', color: 'blue' }, item),
          ),
        );
      },
    },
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
