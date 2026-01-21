import type { AppRulesInfo } from './typings';

import { h } from 'vue';

import { renderTag } from '#/views/common/tag';

export const columns = (init: () => void) => [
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
          2: '包月',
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
    title: '支付价',
  },
  {
    field: 'original_price',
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
    cellRender: {
      authCode: ['recharge:rule:update'],
      checkedChildren: '显示',
      checkedValue: 1,
      fieldValue: 'show_countdown',
      id: 'id',
      name: 'CellStatusSwitch',
      path: '/order/rule/switch',
      reload: init,
      unCheckedChildren: '隐藏',
      unCheckedValue: 0,
    },
    field: 'show_countdown',
    title: '倒计时',
    width: 100,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
