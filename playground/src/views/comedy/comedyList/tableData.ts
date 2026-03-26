import type { ComedyAnimeRow } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderTag } from '#/views/common/tag';

export const columns = (_init: () => void) =>
  [
    {
      cellRender: { name: 'CellComedyAnimeInfo' },
      field: 'info',
      title: '漫剧详情',
      width: 400,
    },
    {
      field: 'anime_type',
      formatter: ({ cellValue }: { cellValue: number }) =>
        ({ 1: '短剧', 2: '漫剧' })[cellValue as 1 | 2] ?? '-',
      title: '类型',
    },
    {
      field: 'anime_status',
      slots: {
        default: ({ row }: { row: ComedyAnimeRow }) => {
          const textMap: Record<number, string> = {
            1: '上架',
            2: '待发布',
            3: '定时上架中',
          };
          const colorMap: Record<number, string> = {
            1: 'success',
            2: 'default',
            3: 'processing',
          };
          const v = row.anime_status;
          if (v === undefined || v === null) return '-';
          return renderTag(v, textMap, colorMap);
        },
      },
      title: '状态',
    },
    {
      field: 'serial_status',
      formatter: ({ cellValue }: { cellValue: number }) =>
        ({ 1: '已完结', 2: '连载中' })[cellValue as 1 | 2] ?? '-',
      title: '连载',
    },
    {
      field: 'series_type',
      formatter: ({ cellValue }: { cellValue: number }) =>
        ({ 1: '全一季', 2: '多季' })[cellValue as 1 | 2] ?? '-',
      title: '系列',
    },
    {
      field: 'spread_status',
      slots: {
        default: ({ row }: { row: ComedyAnimeRow }) => {
          const textMap: Record<number, string> = {
            0: '未推广',
            1: '推广中',
            2: '未推广',
            3: '其他',
          };
          const colorMap: Record<number, string> = {
            0: 'default',
            1: 'success',
            2: 'default',
            3: 'warning',
          };
          const v = row.spread_status;
          if (v === undefined || v === null) return '-';
          return renderTag(v, textMap, colorMap);
        },
      },
      title: '推广',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ] as VxeGridProps['columns'];
