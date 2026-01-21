import type { VxeGridProps } from '#/adapter/vxe-table';

import dayjs from 'dayjs';

import { formatNumber } from '#/views/common/format';

export const columns = [
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: 'ID',
          value: 'user_id',
        },
        {
          label: '姓名',
          value: 'real.real_name',
        },
        {
          label: '手机',
          value: 'spread.mobile',
        },
      ],
    },
    field: 'spread.nickname',
    fixed: 'left',
    title: '达人信息',
    width: 200,
  },
  {
    field: 'transaction_id',
    title: '交易流水号',
    width: 200,
  },
  {
    field: 'account_type',
    formatter: ({ row }) => {
      if (!row.account_type) {
        return '';
      }
      return row.account_type === 1 ? '支付宝' : '银行卡';
    },
    title: '到账方式',
    width: 150,
  },
  {
    field: 'account',
    slots: {
      default: 'accountInfo',
    },
    title: '到账信息',
    width: 300,
  },
  {
    field: 'can_withdrawal_amount',
    formatter: ({ row }) => {
      return Number(row.can_withdrawal_amount / 100).toFixed(2);
    },
    title: '可提现金额',
    width: 150,
  },
  {
    field: 'apply_amount',
    formatter: ({ row }) => {
      return Number(row.apply_amount / 100).toFixed(2);
    },
    title: '申请提现金额',
    width: 150,
  },
  {
    field: 'withdrawal_amount',
    formatter: ({ row }) => {
      return Number(row.withdrawal_amount / 100).toFixed(2);
    },
    title: '当前累计已提现额',
    width: 150,
  },
  {
    field: 'reconciliation_status',
    formatter: ({ row }) => {
      const statusMap = {
        0: '未对账',
        1: '对账成功',
        2: '对账失败',
      };
      return statusMap[row.reconciliation_status as keyof typeof statusMap];
    },
    title: '对账状态',
    width: 150,
  },
  {
    field: 'reconciliation_time',
    title: '对账时间',
    width: 180,
  },
  {
    field: 'reconciliation_remark',
    title: '对账备注',
    width: 150,
  },
  {
    field: 'rec_user.username',
    title: '对账人',
    width: 150,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: {
      default: 'action',
    },
    title: '操作',
    width: 200,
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
