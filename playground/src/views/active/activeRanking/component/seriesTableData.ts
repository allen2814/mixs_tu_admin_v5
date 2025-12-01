import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

export const seriesColumns: VxeGridProps['columns'] = [
  {
    field: 'activity_title',
    slots: {
      default: ({ row }) => {
        const text = row.activity_title || '';
        return h(EllipsisText, { line: 3 }, text);
      },
    },
    title: '所属活动',
  },
  {
    field: 'series_name',
    slots: {
      default: ({ row }) => {
        const text = row.series_name || '';
        return h(EllipsisText, { line: 3 }, text);
      },
    },
    title: '关联剧集',
  },
  {
    cellRender: { name: 'CellImage' },
    field: 'series_cover',
    title: '剧集封面',
  },
  {
    field: 'series_status',
    slots: {
      default: ({ row }) => {
        const status = row.series_status === 1 ? '上架' : '下架';
        const color = row.series_status === 1 ? 'green' : 'red';
        return h(Tag, { color }, { default: () => status });
      },
    },
    title: '剧集状态',
  },
  {
    field: 'cv_intro',
    slots: {
      default: ({ row }) => {
        const text = row.cv_intro || '';
        return h(EllipsisText, { line: 3 }, text);
      },
    },
    title: 'CV简介',
  },
  {
    field: 'series_intro',
    slots: {
      default: ({ row }) => {
        const text = row.series_intro || '';
        return h(EllipsisText, { line: 3 }, text);
      },
    },
    title: '剧集简介',
  },
  {
    field: 'sort_order',
    title: '排序',
  },
  {
    field: 'appointment_user_count',
    title: '预约用户数',
    width: 120,
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
