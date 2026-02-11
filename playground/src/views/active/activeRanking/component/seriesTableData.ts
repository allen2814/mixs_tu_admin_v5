import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

export const seriesColumns: VxeGridProps['columns'] = [
  {
    field: 'rank_title',
    title: '所属活动',
    width: 100,
  },
  {
    field: 'album_name',
    title: '关联剧集',
    width: 100,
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
    width: 100,
  },
  {
    field: 'album_desc',
    slots: {
      default: ({ row }) => {
        const text = row.album_desc || '';
        return h(
          EllipsisText,
          { key: `album_desc-${row.album_id ?? row.id ?? 0}`, line: 3 },
          text,
        );
      },
    },
    title: '剧集简介',
  },
  {
    field: 'cv_desc',
    slots: {
      default: ({ row }) => {
        const text = row.cv_desc || '';
        return h(
          EllipsisText,
          { key: `cv_desc-${row.album_id ?? row.id ?? 0}`, line: 3 },
          text,
        );
      },
    },
    title: 'CV简介',
  },
  {
    field: 'sort',
    title: '排序',
    width: 100,
  },
  {
    field: 'schedule_num',
    title: '预约用户数',
    width: 120,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
