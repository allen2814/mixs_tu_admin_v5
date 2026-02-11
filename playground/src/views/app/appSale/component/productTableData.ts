import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

export const productColumns: VxeGridProps['columns'] = [
  {
    field: 'sale_name',
    slots: {
      default: ({ row }) => {
        const text = row.sale_name || '';
        return h(
          EllipsisText,
          { key: `sale_name-${row.id ?? row.album_id ?? 0}`, line: 3 },
          text,
        );
      },
    },
    title: '所属活动',
  },
  {
    field: 'album_name',
    slots: {
      default: ({ row }) => {
        const text = row.album_name || '';
        return h(
          EllipsisText,
          { key: `album_name-${row.id ?? row.album_id ?? 0}`, line: 3 },
          text,
        );
      },
    },
    title: '关联剧集',
  },
  {
    cellRender: { name: 'CellImage' },
    field: 'album_cover',
    title: '剧集封面',
  },
  {
    field: 'album_status',
    slots: {
      default: ({ row }) => {
        const status = row.album_status === 1 ? '上架' : '下架';
        const color = row.album_status === 1 ? 'green' : 'red';
        return h(Tag, { color }, { default: () => status });
      },
    },
    title: '剧集状态',
  },
  {
    field: 'album_price',
    title: '买断价',
  },
  {
    field: 'sort',
    title: '排序',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
