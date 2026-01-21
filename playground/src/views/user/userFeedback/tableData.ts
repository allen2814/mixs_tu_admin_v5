import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

export const columns = [
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: '用户ID',
          value: 'user_id',
        },
        {
          label: '用户名',
          value: 'nickname',
        },
        {
          label: 'App版本',
          value: 'version',
        },
        {
          label: '手机',
          value: 'model',
        },
      ],
    },
    field: 'user',
    title: '反馈用户',
  },
  {
    field: 'contact',
    title: '联系方式',
  },
  {
    field: 'name',
    title: '用户名',
  },
  {
    field: 'content',
    slots: {
      default: ({ row }) => {
        return h(
          'div',
          {
            class: row.reply ? '' : 'text-orange-600',
          },
          row.content,
        );
      },
    },
    title: '反馈内容',
  },
  {
    field: 'reply',
    title: '回复内容',
  },
  {
    field: 'img_url',
    slots: {
      default: 'images',
    },
    title: '图片',
  },
  {
    field: 'created_at',
    title: '反馈时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
