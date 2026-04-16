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
  { field: 'name', title: '名称', width: 120 },
  { field: 'author', title: '作者名', width: 100 },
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
    cellRender: { name: 'CellImage' },
    field: 'cover_image',
    title: '封面图',
    width: 100,
  },
  {
    field: 'audio_url',
    slots: {
      default: ({ row }) =>
        row?.audio_url
          ? h('audio', {
              controls: true,
              preload: 'metadata',
              src: row.audio_url,
              style: { maxWidth: '100%', width: '260px' },
            })
          : '-',
    },
    title: '铃声',
    width: 280,
  },
  { field: 'duration', title: '时长(秒)', width: 100 },
  { field: 'file_size', title: '文件大小(kb)', width: 110 },
  { field: 'file_format', title: '格式', width: 80 },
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
  { field: 'created_at', title: '创建时间', width: 150 },
  { field: 'updated_at', title: '更新时间', width: 150 },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 150,
  },
];
