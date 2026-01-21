import type { TrainingGroupInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

export const columns = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'title',
    title: '标题',
  },
  {
    field: 'remark',
    slots: {
      default: ({ row: { id, remark } }: { row: TrainingGroupInfo }) => {
        return h(EllipsisText, { key: `remark-${id}`, line: 3 }, remark);
      },
    },
    title: '描述',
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
