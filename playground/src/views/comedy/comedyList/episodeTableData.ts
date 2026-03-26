import type { ComedyEpisodeRow } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderTag } from '#/views/common/tag';

export const episodeColumns: VxeGridProps['columns'] = [
  { field: 'id', title: '选集 ID', width: 90 },
  { field: 'title', minWidth: 160, title: '选集标题' },
  {
    field: 'files',
    slots: { default: 'audio' },
    title: '素材',
    width: '18%',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }: { row: ComedyEpisodeRow }) => {
        const textMap: Record<number, string> = {
          1: '待发布',
          2: '上架',
          3: '定时发布',
        };
        const colorMap: Record<number, string> = {
          1: 'default',
          2: 'success',
          3: 'processing',
        };
        return renderTag(Number(row.status), textMap, colorMap);
      },
    },
    title: '上架状态',
    width: 100,
  },
  {
    field: 'pay_type',
    slots: {
      default: ({ row }: { row: ComedyEpisodeRow }) => {
        const textMap: Record<number, string> = {
          1: '完全免费',
          2: '广告解锁',
          3: 'VIP解锁',
          4: '付费解锁',
        };
        const colorMap: Record<number, string> = {
          1: 'success',
          2: 'processing',
          3: 'warning',
          4: 'error',
        };
        return renderTag(Number(row.pay_type), textMap, colorMap);
      },
    },
    title: '付费类型',
    width: 110,
  },
  { field: 'publish_time', title: '发布时间', width: 170 },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 200,
  },
];
