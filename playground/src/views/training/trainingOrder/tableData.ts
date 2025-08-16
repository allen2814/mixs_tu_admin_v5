import type { TrainingGroupInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import dayjs from 'dayjs';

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
    formatter: ({ row }: { row: TrainingGroupInfo }) => {
      if (!row.pay_time) return '';
      // 判断是否为时间戳（数字类型）
      if (typeof row.pay_time === 'number') {
        return dayjs(row.pay_time).format('YYYY-MM-DD HH:mm:ss');
      }
      // 如果是字符串，直接展示
      if (typeof row.pay_time === 'string') {
        return row.pay_time;
      }
      // 其他情况尝试用 dayjs 格式化
      return dayjs(row.pay_time).format('YYYY-MM-DD HH:mm:ss');
    },
    title: '支付时间',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }: { row: TrainingGroupInfo }) => {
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
    title: '金额',
  },
] as VxeGridProps['columns'];
