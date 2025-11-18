import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

export const seriesColumns: VxeGridProps['columns'] = [
  {
    field: 'album_id',
    title: '剧集ID',
    width: 100,
  },
  {
    field: 'album_desc',
    slots: {
      default: ({ row }) => {
        const text = row.album_desc || '';
        return h(EllipsisText, { line: 3 }, text);
      },
    },
    title: '剧集描述',
  },
  {
    field: 'cv_desc',
    slots: {
      default: ({ row }) => {
        const text = row.cv_desc || '';
        return h(EllipsisText, { line: 3 }, text);
      },
    },
    title: 'CV描述',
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
    field: 'created_at',
    title: '创建时间',
    width: 180,
  },
  {
    field: 'updated_at',
    title: '更新时间',
    width: 180,
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
