import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tag, Tooltip } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: '活动ID',
    width: 100,
  },
  {
    field: 'title',
    slots: {
      default: ({ row }) => {
        const text = row.title || '';
        const displayText = text.length > 20 ? `${text.slice(0, 20)}...` : text;
        return h(
          Tooltip,
          { title: text },
          {
            default: () => displayText,
          },
        );
      },
    },
    title: '活动标题',
  },
  {
    cellRender: { name: 'CellImage' },
    field: 'image',
    title: '活动配图',
  },
  {
    field: 'remark',
    slots: {
      default: ({ row }) => {
        const text = row.remark || '';
        return h(EllipsisText, { line: 3 }, text);
      },
    },
    title: '活动备注',
  },
  {
    field: 'appointment_time',
    slots: {
      default: ({ row }) => {
        return h('div', [
          h('div', `开始: ${row.appointment_start_time || ''}`),
          h('div', `结束: ${row.appointment_end_time || ''}`),
        ]);
      },
    },
    title: '预约时间',
    width: 260,
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const statusMap: Record<string, { color: string; text: string }> = {
          1: { color: 'default', text: '未生效-无剧集' },
          2: { color: 'blue', text: '未开始' },
          3: { color: 'green', text: '预约中' },
          4: { color: 'red', text: '已结束' },
        };
        const status = statusMap[row.status];
        return h(
          Tag,
          { color: status?.color },
          { default: () => status?.text || '' },
        );
      },
    },
    title: '状态',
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
