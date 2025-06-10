import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    field: 'trade_no',
    title: '交易流水号',
  },
  {
    field: 'money',
    title: '打款金额',
  },
  {
    field: 'actual_amount',
    title: '到账金额',
  },
  {
    field: 'handling_fee',
    title: '手续费',
  },
  {
    field: 'tax',
    title: '个人扣税',
  },
] as VxeGridProps['columns'];
