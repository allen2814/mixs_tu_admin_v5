import type { AlbumLimittheaterInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const columns = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'album_names',
    slots: {
      default: ({ row }: { row: AlbumLimittheaterInfo }) => {
        if (!Array.isArray(row.album_names)) return h('div', {}, '');
        return h(
          'div',
          { class: 'flex flex-wrap' },
          row.album_names.map((item: string) =>
            h(Tag, { class: 'mr-2', color: 'blue' }, item),
          ),
        );
      },
    },
    title: '剧集名',
  },
  {
    field: 'content',
    slots: {
      default: ({ row }: { row: AlbumLimittheaterInfo }) => {
        if (!Array.isArray(row.content) || row.content.length === 0) {
          return h('div', {}, '');
        }

        // 剧集类型映射
        const typeMap: Record<number, string> = {
          1: '连续季',
          2: '全一期',
          5: '有声剧',
        };

        // 统计每种类型的数量
        const typeCounts: Record<number, number> = {};
        row.content.forEach(
          (item: { album_ids: number[]; album_type: number }) => {
            const type = item.album_type;
            const count = item.album_ids?.length || 0;
            typeCounts[type] = (typeCounts[type] || 0) + count;
          },
        );

        // 生成显示内容，每个类型一行
        const displayItems = Object.entries(typeCounts)
          .sort(([a], [b]) => Number(a) - Number(b))
          .map(([type, count]) => {
            const typeName = typeMap[Number(type)] || `类型${type}`;
            return h('div', { key: type }, `${typeName} ${count}`);
          });

        return h('div', { class: 'flex flex-col' }, displayItems);
      },
    },
    title: '剧集类型',
  },
  {
    field: 'start_date',
    title: '开始时间',
  },
  {
    field: 'end_date',
    title: '失效时间',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
