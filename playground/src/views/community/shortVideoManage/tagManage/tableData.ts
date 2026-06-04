import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { renderTag } from '#/views/common/tag';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'ID',
    width: 80,
  },
  {
    field: 'name',
    title: '标签名',
  },
  {
    field: 'content',
    slots: {
      default: ({ row }) => {
        return h(
          EllipsisText,
          { key: `content-${row.id}`, line: 2 },
          row.content,
        );
      },
    },
    title: '描述',
    width: '15%',
  },
  {
    field: 'tag_type',
    title: '类型',
    width: 80,
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }) => {
        const textMap = {
          '0': '禁用',
          '1': '启用',
        };
        const colorMap = {
          '0': 'default',
          '1': 'success',
        };
        return renderTag(status, textMap, colorMap);
      },
    },
    title: '状态',
    width: 90,
  },
  {
    field: 'sort_order',
    sortable: true,
    title: '排序',
    width: 80,
  },
  {
    field: 'is_top',
    formatter: ({ row }) => (row.is_top === 1 ? '是' : '否'),
    title: '置顶',
    width: 80,
  },
  {
    field: 'create_source',
    formatter: ({ row }) => (row.create_source === 1 ? '用户' : '后台'),
    title: '来源',
    width: 80,
  },
  {
    field: 'color',
    slots: {
      default: ({ row }) => {
        if (!row.color && !row.background) return '-';
        return h(
          Tag,
          {
            style: {
              backgroundColor: row.background || undefined,
              color: row.color || undefined,
            },
          },
          () => row.name,
        );
      },
    },
    title: '样式预览',
    width: 120,
  },
  {
    field: 'created_at',
    sortable: true,
    title: '创建时间',
    width: '12%',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 140,
  },
];
