import type { VxeGridProps } from '#/adapter/vxe-table';

import { formatNumber8 } from '#/views/common/format';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'date',
    title: '日期',
  },
  {
    field: 'agreement_user',
    formatter: ({ row }) => {
      if (!row.agreement_user) return '';
      return formatNumber8(row.agreement_user);
    },
    title: '开通',
  },
  {
    field: 'close_user',
    title: '流失',
  },
  {
    field: 'net',
    formatter: ({ row }) => {
      if (!row.agreement_user || !row.close_user) return '';
      return formatNumber8(row.agreement_user) - row.close_user;
    },
    title: '开通-流失',
  },
  {
    field: 'earnings_money',
    formatter: ({ row }) => {
      if (!row.earnings_money) return '';
      return formatNumber8(row.earnings_money / 100).toFixed(2);
    },
    title: '毛利',
  },
];
