import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns: VxeGridProps['columns'] = [
  {
    cellRender: { name: 'CellStoryInfo' },
    field: 'info',
    title: '小说详情',
  },
  {
    field: 'spread_count',
    slots: {
      default: 'spread_count',
    },
    title: '总别名',
  },
  {
    field: 'spread_unUse_count',
    slots: {
      default: 'spread_unUse_count',
    },
    title: '未使用别名',
  },
  {
    field: 'spread_use_count',
    slots: {
      default: 'spread_use_count',
    },
    title: '已使用别名',
  },
];
