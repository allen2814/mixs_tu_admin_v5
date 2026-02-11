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
    field: 'type',
    slots: {
      default: ({ row }) => {
        return h('div', row.type === 1 ? '广播剧' : '小说');
      },
    },
    title: '商品类型',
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
        return h(EllipsisText, { key: `remark-${row.id}`, line: 3 }, text);
      },
    },
    title: '活动备注',
  },
  {
    field: 'display_time',
    slots: {
      default: ({ row }) => {
        return h('div', [
          h('div', `开始: ${row.display_start || ''}`),
          h('div', `结束: ${row.display_end || ''}`),
        ]);
      },
    },
    title: '展示时间',
    width: 260,
  },
  {
    field: 'sale_time',
    slots: {
      default: ({ row }) => {
        return h('div', [
          h('div', `开始: ${row.sale_start || ''}`),
          h('div', `结束: ${row.sale_end || ''}`),
        ]);
      },
    },
    title: '秒杀时间',
    width: 260,
  },
  {
    field: 'discount',
    formatter: ({ row }) => {
      return `${row.discount}折`;
    },
    title: '秒杀折扣',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const statusMap: Record<string, { color: string; text: string }> = {
          1: { color: 'default', text: '未生效-无商品' },
          2: { color: 'blue', text: '展示中' },
          3: { color: 'green', text: '售卖中' },
          4: { color: 'red', text: '已过期' },
          5: { color: 'orange', text: '待展示' },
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
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
