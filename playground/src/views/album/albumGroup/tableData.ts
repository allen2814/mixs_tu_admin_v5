import type { AlbumGroupInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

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
    slots: {
      default: ({ row }: { row: AlbumGroupInfo }) =>
        h(EllipsisText, { key: `intro-${row.id}`, line: 3 }, row.intro),
    },
    title: '简介',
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
