import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

export const columns = [
  {
    cellRender: {
      name: 'CellUserInfo',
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
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
