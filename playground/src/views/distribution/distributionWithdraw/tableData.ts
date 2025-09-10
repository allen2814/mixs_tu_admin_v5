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
  },
  {
    field: 'account_type',
    formatter: ({ row }) => {
      return row.account_type === 1 ? '支付宝' : '银行卡';
    },
    title: '到账方式',
  },
  {
    field: 'status',
    formatter: ({ row }) => {
      const statusMap = {
        0: '待审核',
        1: '提现成功',
        2: '提现失败',
        3: '已取消',
      };
      return statusMap[row.status as keyof typeof statusMap];
    },
    title: '状态',
  },
  {
    field: 'apply_amount',
    formatter: ({ row }) => {
      return Number(row.apply_amount / 100).toFixed(2);
    },
    title: '申请提现金额',
  },
  {
    field: 'actual_amount',
    formatter: ({ row }) => {
      return Number(row.actual_amount / 100).toFixed(2);
    },
    title: '实际到账金额',
  },
  {
    field: 'fee',
    formatter: ({ row }) => {
      return Number(row.fee / 100).toFixed(2);
    },
    title: '手续费',
  },
  {
    field: 'tax',
    formatter: ({ row }) => {
      return Number(row.tax / 100).toFixed(2);
    },
    title: '个人扣税',
  },
  {
    field: 'review_time',
    title: '审核时间',
  },
  {
    field: 'review_remark',
    title: '审核备注',
  },
  // {
  //   field: 'complete_time',
  //   title: '完成时间',
  // },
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
  },
  {
    field: 'reconciliation_remark',
    title: '对账备注',
  },
  {
    field: 'action',
    slots: {
      default: 'action',
    },
    title: '操作',
  },
] as VxeGridProps['columns'];
