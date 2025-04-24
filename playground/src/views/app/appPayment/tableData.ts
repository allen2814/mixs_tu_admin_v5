import type { VxeGridProps } from '#/adapter/vxe-table';

export const baseColumns = [
  {
    field: 'date',
    fixed: 'left',
    title: '日期',
    width: 120,
  },
] as VxeGridProps['columns'];
