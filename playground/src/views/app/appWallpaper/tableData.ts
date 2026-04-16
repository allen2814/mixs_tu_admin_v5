import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  { field: 'id', title: 'ID', width: 80 },
  {
    field: 'category',
    slots: {
      default: ({ row }) => row?.category?.name ?? '-',
    },
    title: '分类',
    width: 120,
  },
  {
    cellRender: { name: 'CellImage' },
    field: 'image_url',
    title: '壁纸图片',
    width: 120,
  },
  { field: 'name', title: '名称' },
  {
    field: 'description',
    minWidth: 120,
    slots: {
      default: ({ row }) => {
        const text = row.description || '-';
        return h(EllipsisText, { key: `description-${row.id}`, line: 3 }, text);
      },
    },
    title: '描述',
  },
  {
    field: 'resolution_width',
    slots: {
      default: ({ row }) =>
        row?.resolution_width && row?.resolution_height
          ? `${row.resolution_width}×${row.resolution_height}`
          : '-',
    },
    title: '分辨率',
    width: 110,
  },
  { field: 'file_format', title: '格式', width: 80 },
  { field: 'likes_count', title: '点赞数', width: 90 },
  { field: 'sort_order', title: '排序', width: 80 },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const enable = row?.status === 1;
        const color = enable ? 'green' : 'red';
        const text = enable ? '启用' : '禁用';
        return h(Tag, { color }, () => text);
      },
    },
    title: '状态',
    width: 90,
  },
  { field: 'created_at', title: '创建时间', width: 170 },
  { field: 'updated_at', title: '更新时间', width: 170 },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 150,
  },
];
