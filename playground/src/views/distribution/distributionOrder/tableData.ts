import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    cellRender: {
      name: 'CellUserInfo',
    },
    field: 'user',
    title: '用户',
  },
  {
    field: 'income_date',
    title: '日期',
  },
  {
    field: 'daily_income',
    title: '金额',
  },
] as VxeGridProps['columns'];
