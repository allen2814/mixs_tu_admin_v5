import type { TrainingGroupInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

export const columns = [
  {
    field: 'course_id',
    title: '课程ID',
  },
  {
    field: 'sn',
    title: '订单号',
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
    field: 'pay_time',
    title: '支付时间',
  },
  {
    field: 'status',
    title: '状态',
  },
  {
    field: 'money',
    title: '金额',
  },
] as VxeGridProps['columns'];
