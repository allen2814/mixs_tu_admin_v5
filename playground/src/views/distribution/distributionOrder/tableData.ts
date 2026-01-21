import type { VxeGridProps } from '#/adapter/vxe-table';

import dayjs from 'dayjs';

import { formatNumber } from '#/views/common/format';

export const columns = [
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: '姓名',
          value: 'real.real_name',
        },
        {
          label: '手机',
          value: 'spread.mobile',
        },
        {
          label: '用户ID',
          value: 'real.user_id',
        },
      ],
    },
    field: 'spread.nickname',
    title: '达人信息',
    width: 200,
  },
  {
    field: 'income_date',
    title: '日期',
  },
  {
    field: 'daily_income',
    formatter: ({ row }) => {
      return Number((row?.daily_income / 100).toFixed(2));
    },
    title: '金额',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: {
      default: 'action',
    },
    title: '订单',
  },
] as VxeGridProps['columns'];

export const orderColumns = [
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: '用户ID',
          value: 'user_id',
        },
        {
          label: '达人ID',
          value: 'spread_user_id',
        },
        {
          label: '达人昵称',
          value: 'spread.nickname',
        },
      ],
    },
    title: '用户',
  },
  {
    field: 'alias_name',
    title: '别名',
  },
  // {
  //   field: 'charge_type',
  //   slots: {
  //     default: ({ row }) => {
  //       const values = row?.order?.charge_type;
  //       const text = {
  //         1: '胡萝卜',
  //         2: '包月',
  //         3: '连续包月',
  //         4: '包年',
  //         5: '天',
  //       };
  //       const color = {
  //         1: '#c89932',
  //         2: '#ffd900',
  //         3: '#68be8d',
  //         4: '#00a497',
  //         5: '#ee827c',
  //       };
  //       return h(
  //         Tag,
  //         { color: color[values as keyof typeof color] },
  //         () => text[values as keyof typeof text],
  //       );
  //     },
  //   },
  //   title: '充值类型',
  // },
  {
    field: 'order.rule.desc',
    title: '充值类型',
  },
  {
    field: 'money',
    slots: {
      default: ({ row: { order } }: { row: any }) => {
        return formatNumber(order?.money, 100, 2);
      },
    },
    title: '充值金额',
  },
  {
    field: 'pay_time',
    formatter: ({ row }) => {
      return dayjs.unix(row.order.pay_time).format('YYYY-MM-DD HH:mm:ss');
    },
    title: '充值时间',
  },
  {
    field: 'is_fake',
    slots: {
      default: ({ row: { is_fake } }: { row: any }) => {
        return is_fake === 1 ? '否' : '是';
      },
    },
    title: '是否虚拟订单',
  },
  {
    field: 'order.sn',
    title: '订单号',
    width: '20%',
  },
] as VxeGridProps['columns'];
