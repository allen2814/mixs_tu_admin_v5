import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    cellRender: { name: 'CellAlbumInfo' },
    field: 'info',
    title: '剧集详情',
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

export const drawerColumns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'alias_name',
    title: '别名词',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'is_use',
    slots: {
      default: ({ row }) => {
        return h(
          Tag,
          {
            color: row.is_use === 1 ? '#dde3e9' : 'success',
          },
          () => (row.is_use === 1 ? '已使用' : '未使用'),
        );
      },
    },
    title: '是否使用',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: {
      default: 'action',
    },
    title: '操作',
  },
];
