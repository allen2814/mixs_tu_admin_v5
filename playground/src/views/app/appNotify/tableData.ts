import type { AppNotifyInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import dayjs from 'dayjs';

import { renderTag } from '#/views/common/tag';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'title',
    title: '标题',
  },
  {
    field: 'message_content',
    title: '内容',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { cron_time, status } }: { row: AppNotifyInfo }) => {
        const colorMap = {
          0: '#cd5e3c',
          1: '#38b48b',
          3: '#e60033',
          8: '#dccb18',
        };
        const textMap = {
          0: '草稿',
          1: '已发送',
          3: '发送失败',
          8: '定时发送',
        };
        return h('div', {}, [
          renderTag(status, textMap, colorMap),
          status === 8
            ? h('div', {}, dayjs.unix(cron_time).format('YYYY-MM-DD HH:mm:ss'))
            : null,
        ]);
      },
    },
    title: '状态',
  },
  {
    field: 'view_count',
    title: '发送人数',
  },
  {
    field: 'receiver_count',
    title: '送达人数',
  },
  {
    field: 'click_count',
    title: '点击人数',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'updated_at',
    title: '更新时间',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
