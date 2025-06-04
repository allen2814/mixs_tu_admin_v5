import type { AppRulesInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { renderTag } from '#/views/common/tag';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'title',
    title: '名称',
  },
  {
    field: 'os',
    slots: {
      default: ({ row: { os } }: { row: AppRulesInfo }) => {
        const colorMap = {
          1: '#38b48b',
          2: '#cd5e3c',
          3: '#dccb18',
        };
        const textMap = {
          1: '安卓',
          2: '苹果',
          3: '鸿蒙',
        };
        return h('div', {}, [renderTag(os, textMap, colorMap)]);
      },
    },
    title: '系统',
  },
  {
    field: 'recharge_type',
    slots: {
      default: ({ row: { recharge_type } }: { row: AppRulesInfo }) => {
        const colorMap = {
          1: '#38b48b',
          2: '#cd5e3c',
        };
        const textMap = {
          1: '充值',
          2: '赠送',
        };
        return h('div', {}, [renderTag(recharge_type, textMap, colorMap)]);
      },
    },
    title: '类型',
  },
  {
    field: 'children_type',
    slots: {
      default: ({ row: { children_type } }: { row: AppRulesInfo }) => {
        const colorMap = {
          1: '#38b48b',
          2: '#cd5e3c',
          3: '#dccb18',
          4: '#e60033',
          5: '#dccb18',
        };
        const textMap = {
          1: '充值-胡萝卜',
          2: '充值-金萝卜',
          3: '包月-广播剧VIP',
          4: '包月-SVIP',
          5: '包月-小说VIP',
        };
        return h('div', {}, [renderTag(children_type, textMap, colorMap)]);
      },
    },
    title: '子类型',
  },
  {
    field: 'type_num',
    title: '类型数量',
  },
  {
    field: 'money',
    formatter: ({ row }: { row: AppRulesInfo }) => {
      return Number((row.money || 0) / 100).toFixed(2);
    },
    title: '支付价',
  },
  {
    field: 'original_price',
    formatter: ({ row }: { row: AppRulesInfo }) => {
      return Number((row.original_price || 0) / 100).toFixed(2);
    },
    title: '原价',
  },
  {
    field: 'desc',
    title: '描述',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
