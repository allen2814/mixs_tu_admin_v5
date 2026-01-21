import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '话题',
  },
  {
    field: 'content',
    slots: {
      default: ({ row }) => {
        return h(
          EllipsisText,
          { key: `content-${row.id}`, line: 3 },
          row.content,
        );
      },
    },
    title: '话题描述',
    width: '20%',
  },
  {
    field: 'use_count',
    sortable: true,
    title: '帖子数量',
  },
  {
    field: 'created_at',
    sortable: true,
    title: '创建时间',
  },
  {
    field: 'latest_post_at',
    sortable: true,
    title: '最新发帖时间',
  },
  {
    field: 'sort_order',
    slots: {
      default: ({ row }) => {
        return h('div', { class: 'flex flex-col justify-around pl-5' }, [
          h(
            'span',
            { class: 'text-sm text-gray-500' },
            row.is_top === 1 ? '置顶' : '未置顶',
          ),
          !!row.is_top &&
            h(
              'span',
              { class: 'text-sm text-gray-500' },
              `置顶排序: ${row.sort_order}`,
            ),
        ]);
      },
    },
    sortable: true,
    title: '置顶信息',
  },
  {
    field: 'create_source',
    formatter: ({ row }) => {
      return row.create_source === 1 ? '用户' : '后台';
    },
    title: '创建来源',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
