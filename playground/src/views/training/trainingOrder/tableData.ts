import type { TrainingOrderInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import dayjs from 'dayjs';

import { formatNumber } from '#/views/common/format';
import { renderTag } from '#/views/common/tag';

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
      default: ({ row: { id, remark } }: { row: TrainingOrderInfo }) => {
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
    formatter: ({ row }: { row: TrainingOrderInfo }) => {
      return row.pay_time
        ? dayjs(row.pay_time).format('YYYY-MM-DD HH:mm:ss')
        : '';
    },
    title: '支付时间',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }: { row: TrainingOrderInfo }) => {
        const statusMap = {
          0: '待支付',
          1: '已支付',
        };
        const colorMap = {
          0: '#ff4d4f',
          1: '#88cb7f',
        };
        return renderTag(status, statusMap, colorMap);
      },
    },
    title: '状态',
  },
  {
    field: 'money',
    slots: {
      default: ({ row: { money } }: { row: TrainingOrderInfo }) => {
        return formatNumber(money, 100, 2);
      },
    },
    title: '金额',
  },
] as VxeGridProps['columns'];
