import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'title',
    title: '标题',
  },
  {
    field: 'content',
    title: '内容',
  },
  {
    field: 'original_content',
    title: '原文',
  },
  {
    field: 'ip',
    title: 'ip地址',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const typeMap: { [key: string]: string } = {
          '-1': '审核未通过',
          '0': '待审核',
          '1': '审核通过',
        };
        const type = typeMap[row?.status as keyof typeof typeMap] || '';
        return h('span', {}, type);
      },
    },
    title: '状态',
  },
  {
    field: 'is_top',
    slots: {
      default: ({ row }) => {
        const typeMap: { [key: string]: string } = { '0': '否', '1': '是' };
        const type = typeMap[row?.is_top as keyof typeof typeMap] || '';
        return h('span', {}, type);
      },
    },
    title: '置顶标识',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
