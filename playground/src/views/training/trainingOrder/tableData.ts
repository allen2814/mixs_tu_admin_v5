import type { TrainingOrderInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import dayjs from 'dayjs';

import { formatNumber } from '#/views/common/format';
import { renderTag } from '#/views/common/tag';

export const columns = [
  {
    cellRender: {
      name: 'CellUserInfo',
    },
    field: 'user_info',
    title: '用户',
    width: 200,
  },
  {
    field: 'course_id',
    title: '课程ID',
    width: 100,
  },
  {
    field: 'source_name',
    title: '课程名称',
    width: 220,
  },
  {
    field: 'sn',
    title: '订单号',
    width: 200,
  },
  {
    field: 'remark',
    slots: {
      default: ({ row: { id, remark } }: { row: TrainingOrderInfo }) => {
        return h(EllipsisText, { key: `remark-${id}`, line: 3 }, remark);
      },
    },
    title: '描述',
    width: 180,
  },
  {
    field: 'created_at',
    title: '创建时间',
    width: 200,
  },
  {
    field: 'pay_time',
    formatter: ({ row }: { row: TrainingOrderInfo }) => {
      if (!row.pay_time) return '';
      if (typeof row.pay_time === 'number') {
        return dayjs.unix(row.pay_time).format('YYYY-MM-DD HH:mm:ss');
      }
      if (typeof row.pay_time === 'string') {
        return row.pay_time;
      }
      return dayjs.unix(row.pay_time).format('YYYY-MM-DD HH:mm:ss');
    },
    title: '支付时间',
    width: 200,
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
    width: 100,
  },
  {
    field: 'money',
    slots: {
      default: ({ row: { money } }: { row: TrainingOrderInfo }) => {
        return formatNumber(money, 100, 2);
      },
    },
    title: '金额',
    width: 200,
  },
] as VxeGridProps['columns'];
