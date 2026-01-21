import type { MusicMusicInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { renderTag } from '#/views/common/tag';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'audio_name',
    title: '音乐名称',
  },
  {
    field: 'singers',
    slots: {
      default: ({ row }) => {
        if (!row) return h('div', {}, '');
        const { singers } = row;
        return h(
          'div',
          {},
          singers.map((item: { name: string }) => item.name).join(','),
        );
      },
    },
    title: '歌手',
  },
  {
    cellRender: {
      name: 'CellImage',
    },
    field: 'img',
    title: '封面',
  },
  {
    field: 'album.name',
    title: '专辑名',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }: { row: MusicMusicInfo }) => {
        const textMap = {
          0: '待发布',
          1: '已发布',
          2: '定时发布',
        };
        const colorMap = {
          0: '#ff4d4f',
          1: '#88cb7f',
          2: '#ffc53d',
        };
        return renderTag(status, textMap, colorMap);
      },
    },
    title: '状态',
  },
  {
    field: 'seconds',
    title: '时长/秒',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'published_at',
    title: '发布时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
