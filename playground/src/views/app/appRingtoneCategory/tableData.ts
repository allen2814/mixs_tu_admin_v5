import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  { field: 'id', title: 'ID', width: 80 },
  { field: 'name', title: '名称' },
  { field: 'description', title: '描述' },
  { field: 'sort_order', title: '排序', width: 100 },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const enable = row?.status === 1;
        const color = enable ? 'green' : 'red';
        const text = enable ? '启用' : '不启用';
        return h(Tag, { color }, () => text);
      },
    },
    title: '状态',
    width: 100,
  },
  { field: 'created_at', title: '创建时间', width: 180 },
  { field: 'updated_at', title: '更新时间', width: 180 },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 150,
  },
];
