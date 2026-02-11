import type { NewYearOrderInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

export const columns: VxeGridProps<NewYearOrderInfo>['columns'] = [
  {
    field: 'id',
    slots: {
      default: ({ row }) => {
        return h('div', row.id || '');
      },
    },
    title: '订单ID',
    width: 80,
  },
  {
    field: 'user_info',
    slots: {
      default: ({ row }) => {
        return h('div', [
          h('div', `ID: ${row.user_id}`),
          h('div', `手机号: ${row.receiver_phone || ''}`),
          h('div', `昵称: ${row.user?.nickname || ''}`),
        ]);
      },
    },
    title: '用户信息',
    width: 180,
  },
  {
    field: 'item_name',
    slots: {
      default: ({ row }) => {
        const text = row.item_name || '';
        return h('div', text);
      },
    },
    title: '商品名称',
    width: 200,
  },
  {
    field: 'item_amount',
    slots: {
      default: ({ row }) => {
        return h('div', row.item_amount || 0);
      },
    },
    title: '商品数量',
    width: 100,
  },
  {
    field: 'order_total_amount',
    slots: {
      default: ({ row }) => {
        return h('div', [
          h('div', `¥${row.order_total_amount || '0.00'}`),
          h(
            'div',
            { style: { color: '#999', fontSize: '14px' } },
            '(用户实际支付的金额)',
          ),
        ]);
      },
    },
    title: '订单金额',
    width: 180,
  },
  {
    field: 'pay_type',
    slots: {
      default: ({ row }) => {
        const channelMap: Record<number, string> = {
          1: '微信',
          2: '微信扫码',
          3: '支付宝',
        };
        return h('div', channelMap[row.pay_type] || '未知方式');
      },
    },
    title: '支付方式',
    width: 120,
  },
  {
    field: 'sn',
    slots: {
      default: ({ row }) => {
        return h('div', row.sn || '-');
      },
    },
    title: '商户订单号',
    width: 240,
  },
  {
    field: 'pay_time',
    slots: {
      default: ({ row }) => {
        if (!row.pay_time || row.pay_time === 0) {
          return h('div', '-');
        }
        const date = new Date(row.pay_time * 1000);
        const timeStr = date.toLocaleString('zh-CN', {
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          month: '2-digit',
          second: '2-digit',
          year: 'numeric',
        });
        return h('div', [
          h('div', timeStr),
          h(
            'div',
            { style: { color: '#999', fontSize: '14px' } },
            '(订单支付时间)',
          ),
        ]);
      },
    },
    title: '支付时间',
    width: 180,
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const statusMap: Record<number, { color: string; text: string }> = {
          0: { color: 'default', text: '待支付' },
          1: { color: 'orange', text: '待发货' },
          2: {
            color: 'blue',
            text: '已发货',
          },
          3: { color: 'red', text: '已退款' },
        };
        const status = statusMap[row.status];
        const tagElement = h(
          Tag,
          { color: status?.color },
          { default: () => status?.text || `未知状态(${row.status})` },
        );

        // 如果是已发货状态，显示订单号和快递单号
        if (row.status === 2) {
          return h('div', [
            tagElement,
            h(
              'div',
              { style: { color: '#999', fontSize: '14px' } },
              `(快递单号: ${row.logistics_sn || '-'})`,
            ),
          ]);
        }

        return tagElement;
      },
    },
    title: '状态',
    width: 260,
  },
  {
    field: 'remark',
    slots: {
      default: ({ row }) => {
        const text = row.remark || '';
        return h(
          EllipsisText,
          { key: `remark-${row.id}`, line: 2, maxWidth: '100%' },
          text || '-',
        );
      },
    },
    title: '备注',
    width: 200,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 200,
  },
];
