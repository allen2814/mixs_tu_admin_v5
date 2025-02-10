import type { AlbumConsumeInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    cellRender: {
      name: 'CellBasicAlbumInfo',
    },
    field: 'name',
    title: '剧集',
  },
  {
    cellRender: {
      name: 'CellUserInfo',
    },
    field: 'user',
    title: '用户',
  },
  {
    field: 'props_name',
    title: '礼物',
  },
  {
    field: 'egold',
    formatter: ({ row: { consume } }: { row: AlbumConsumeInfo }) => {
      if (!consume) return '';
      return Math.floor(Number(consume.egold));
    },
    title: '价值',
  },
  {
    cellRender: {
      failText: '虚拟',
      name: 'CellBadge',
      propsValue: 2,
      successText: '真实',
    },
    field: 'type_id',
    title: '来源',
    width: 100,
  },
  {
    field: 'created_at',
    title: '时间',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
    width: 100,
  },
] as VxeGridProps['columns'];
