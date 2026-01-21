import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    cellRender: {
      name: 'CellBasicAlbumInfo',
    },
    field: 'album',
    title: '剧集',
  },
  {
    field: 'total_click_sum',
    title: '总播放量',
  },
  {
    field: 'heat_value',
    slots: { default: 'heatValue' },
    title: '当前热度值(w)',
  },
  {
    field: 'initial_value',
    title: '基础值',
  },
  {
    field: 'day_click_sum',
    title: '日播放量',
  },
  {
    field: 'week_click_sum',
    title: '周播放量',
  },
  {
    field: 'month_click_sum',
    title: '月播放量',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
