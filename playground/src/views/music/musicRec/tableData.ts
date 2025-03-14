import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'music.audio_name',
    title: '音乐名称',
  },
  {
    cellRender: {
      name: 'CellImage',
    },
    field: 'thumb_url',
    title: '封面',
  },
  {
    field: 'sort_order',
    title: '排序',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const text = row.status === 1 ? '正常' : '隐藏';
        const color = row.status === 1 ? 'green' : '#f2f2f2';
        return h(Tag, { color }, () => text);
      },
    },
    title: '状态',
  },
  {
    field: 'start_time',
    title: '生效时间',
  },
  {
    field: 'end_time',
    title: '到期时间',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
