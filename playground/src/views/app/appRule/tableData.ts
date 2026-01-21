import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge, Tag } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'type_id',
    slots: {
      default: 'type_id',
    },
    title: '类型',
  },
  {
    field: 'name',
    title: '名称',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const text = row?.status === 1 ? '正常' : '禁用';
        const color = row?.status === 1 ? 'green' : 'red';
        return h(Badge, { color, text });
      },
    },
    title: '状态',
  },
  {
    field: 'description',
    title: '描述',
  },
  {
    field: 'money',
    slots: {
      default: ({ row }) => {
        return h('div', {}, [
          h('div', {}, `原价:${row?.money / 100}元`),
          row.is_activity
            ? h('div', {}, `活动价:${row.activity_money / 100}元`)
            : null,
        ]);
      },
    },
    title: '价格',
  },
  {
    field: 'desc_1',
    title: '描述1',
  },
  {
    field: 'desc_2',
    title: '描述2',
  },
  {
    field: 'desc_3',
    title: '描述3',
  },
  {
    field: 'sort_order',
    slots: { default: 'edit_num' },
    title: '排序',
  },
  {
    field: 'is_svip',
    slots: {
      default: ({ row }) => {
        const color = row?.is_svip === 1 ? 'green' : 'red';
        const texts = row?.is_svip === 1 ? '是' : '否';
        return h(Tag, { color }, () => texts);
      },
    },
    title: '是否SVIP',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: {
      default: 'action',
    },
    title: '操作',
  },
];
