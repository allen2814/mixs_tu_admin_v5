import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '部门名称',
    treeNode: true,
  },
  {
    field: 'leader',
    title: '负责人',
  },
  {
    field: 'phone',
    title: '手机号',
  },
  {
    field: 'sort',
    title: '排序',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const status = row.status;
        const enable = Math.trunc(status) === 1;
        const color = enable ? 'green' : 'red';
        const text = enable ? '启用' : '停用';
        return h(Tag, { color }, () => text);
      },
    },
    title: '状态',
  },
  {
    field: 'remark',
    title: '备注',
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
];
