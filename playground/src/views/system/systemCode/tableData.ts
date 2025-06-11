import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge, Tag } from 'ant-design-vue';
import dayjs from 'dayjs';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '名称',
  },
  {
    field: 'money',
    slots: {
      default: ({ row }) => {
        return `${row.money / 100}元`;
      },
    },
    title: '面值',
    width: 120,
  },
  {
    field: 'exchage_code',
    title: '兑换码',
  },
  {
    field: 'end_time',
    slots: {
      default: ({ row }) => {
        if (Number.isInteger(row.end_time)) {
          return dayjs.unix(row.end_time).format('YYYY-MM-DD HH:mm:ss');
        }
        return row.end_time;
      },
    },
    title: '有效期',
  },
  {
    field: 'card_type',
    slots: {
      default: ({ row }) => {
        const color = {
          1: '#68be8d',
          2: '#cd5e3c',
          3: '#007b43',
        };
        const text = {
          1: 'QQ音乐',
          2: '网易云',
          3: '腾讯视频',
        };
        return h(Badge, {
          color: color[row.card_type as keyof typeof color],
          text: text[row.card_type as keyof typeof text],
        });
      },
    },
    title: '卡类型',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const color = row.status === 0 ? 'green' : 'red';
        const text = row.status === 0 ? '待发送' : '已发送';
        return h(Tag, { color }, () => text);
      },
    },
    title: '状态',
  },
  {
    field: 'created_at',
    title: '入库时间',
  },
];
