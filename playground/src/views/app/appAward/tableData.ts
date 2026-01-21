import type { AppAwardInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderTag } from '#/views/common/tag';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '名称',
    width: '7%',
  },
  {
    field: 'type',
    slots: {
      default: ({ row: { type } }: { row: AppAwardInfo }) => {
        const textMap = {
          1: '虚拟奖品',
          2: '实物奖品',
          3: '感谢参与',
        };
        const colorMap = {
          1: 'processing',
          2: '#1e1e1e',
          3: 'success',
        };
        return renderTag(type, textMap, colorMap);
      },
    },
    title: '类型',
    width: '7%',
  },
  {
    field: 'prize_type',
    slots: {
      default: ({ row: { prize_type } }: { row: AppAwardInfo }) => {
        const textMap = {
          1: '会员',
          2: '胡萝卜',
        };
        const colorMap = {
          1: '#68be8d',
          2: '#c89932',
        };
        return renderTag(prize_type, textMap, colorMap);
      },
    },
    title: '虚拟奖类型',
    width: '7%',
  },
  {
    field: 'type_num',
    title: '虚拟奖数量',
    width: '7%',
  },
  {
    field: 'prize_num',
    title: '中奖人数',
    width: '7%',
  },
  {
    field: 'prize_num_used',
    title: '已使用数量',
    width: '7%',
  },
  {
    field: 'prize_rate',
    formatter: ({ row: { prize_rate } }: { row: AppAwardInfo }) => {
      return `${prize_rate}%`;
    },
    title: '中奖概率',
    width: '7%',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }: { row: AppAwardInfo }) => {
        const textMap = {
          1: '正常',
          2: '禁用',
        };
        const colorMap = {
          1: 'success',
          2: 'error',
        };
        return renderTag(status, textMap, colorMap);
      },
    },
    title: '状态',
    width: '7%',
  },
  {
    field: 'begin_date',
    formatter: ({ row: { begin_date, end_date } }: { row: AppAwardInfo }) => {
      return `${begin_date} - ${end_date}`;
    },
    title: '时间',
  },
  {
    field: 'remark',
    title: '备注',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: '10%',
  },
];
