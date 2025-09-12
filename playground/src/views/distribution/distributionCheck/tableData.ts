import type { VxeGridProps } from '#/adapter/vxe-table';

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
      ],
    },
    field: 'spread.nickname',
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
      return row.account_type === 1 ? '支付宝' : '银行卡';
    },
    title: '到账方式',
  },
  {
    field: 'can_withdrawal_amount',
    formatter: ({ row }) => {
      return Number(row.can_withdrawal_amount / 100).toFixed(2);
    },
    title: '可提现金额',
  },
  {
    field: 'apply_amount',
    formatter: ({ row }) => {
      return Number(row.apply_amount / 100).toFixed(2);
    },
    title: '申请提现金额',
  },
  {
    field: 'withdrawal_amount',
    formatter: ({ row }) => {
      return Number(row.withdrawal_amount / 100).toFixed(2);
    },
    title: '当前累计已提现额',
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
  },
  {
    field: 'reconciliation_time',
    title: '对账时间',
    width: 180,
  },
  {
    field: 'reconciliation_remark',
    title: '对账备注',
  },
  {
    field: 'rec_user.username',
    title: '对账人',
  },
  {
    field: 'action',
    slots: {
      default: 'action',
    },
    title: '操作',
  },
] as VxeGridProps['columns'];
