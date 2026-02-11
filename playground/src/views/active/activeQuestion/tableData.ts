import type { ActiveQuestionActivityInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tag, Tooltip } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: '活动ID',
    width: 120,
  },
  {
    field: 'title',
    slots: {
      default: ({ row }: { row: ActiveQuestionActivityInfo }) => {
        const text = row.title || '';
        const displayText = text.length > 20 ? `${text.slice(0, 20)}...` : text;
        return h(Tooltip, { title: text }, { default: () => displayText });
      },
    },
    title: '活动标题',
    width: 160,
  },
  {
    field: 'remark',
    slots: {
      default: ({ row }: { row: ActiveQuestionActivityInfo }) => {
        const text = row.remark || '';
        return h(EllipsisText, { key: `remark-${row.id}`, line: 2 }, text);
      },
    },
    title: '活动备注',
    width: 320,
  },
  {
    field: 'start_at',
    slots: {
      default: ({ row }: { row: ActiveQuestionActivityInfo }) => {
        return h('div', [
          h('div', `开始: ${row.start_at || ''}`),
          h('div', `结束: ${row.end_at || ''}`),
        ]);
      },
    },
    title: '活动时间',
    width: 260,
  },
  {
    field: 'status',
    slots: {
      default: ({ row }: { row: ActiveQuestionActivityInfo }) => {
        const statusMap: Record<number, { color: string; text: string }> = {
          0: { color: 'default', text: '未生效-无剧集' },
          1: { color: 'blue', text: '未开始' },
          2: { color: 'green', text: '活动中' },
          3: { color: 'red', text: '已结束' },
        };
        const status = statusMap[row.status ?? 0];
        return h(
          Tag,
          { color: status?.color },
          { default: () => status?.text || '' },
        );
      },
    },
    title: '状态',
    width: 130,
  },
  {
    field: 'participate_num',
    title: '答题参与用户数',
    width: 160,
  },
  {
    field: 'correct_num',
    title: '答对用户数',
    width: 140,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 320,
  },
];
