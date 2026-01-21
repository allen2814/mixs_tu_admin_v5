import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge, Tag } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'card_no',
    title: '卡号',
  },
  {
    field: 'name',
    title: '兑换码名称',
  },
  {
    slots: {
      default: ({ row }) => {
        const color = {
          1: '#68be8d',
          2: '#cd5e3c',
        };
        const text = {
          1: 'SVIP',
          2: 'VIP',
        };
        return h(Badge, {
          color: color[row.type as keyof typeof color],
          text: text[row.type as keyof typeof text],
        });
      },
    },
    title: '卡类型',
  },
  {
    field: 'code',
    title: '兑换码',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const color = row.status === '1' ? 'green' : 'red';
        const text = row.status === '1' ? '未兑换' : '已兑换';
        return h(Tag, { color }, () => text);
      },
    },
    title: '兑换状态',
  },
  {
    field: 'price',
    title: '实际销售金额',
  },
  {
    field: 'channel',
    title: '兑换渠道',
  },
  {
    field: 'expire_date',
    title: '过期时间',
  },
  {
    field: 'days',
    title: '时长/天',
  },
  {
    field: 'is_effective',
    slots: {
      default: ({ row }) => {
        const color = row.is_effective === '1' ? 'green' : 'red';
        const text = row.is_effective === '1' ? '有效' : '无效';
        return h(Tag, { color }, () => text);
      },
    },
    title: '兑换码状态',
  },
  {
    field: 'created_at',
    title: '入库时间',
  },
  {
    field: 'updated_at',
    title: '更新日期',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: {
      default: 'action',
    },
    title: '操作',
  },
];
