import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { createIconifyIcon } from '@vben/icons';

import { Tag } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '菜单名称',
    treeNode: true,
  },
  {
    field: 'icon',
    slots: {
      default: ({ row }) => {
        return h(createIconifyIcon(row.icon), {
          class: 'size-5',
        });
      },
    },
    title: '图标',
  },
  {
    field: 'code',
    title: '权限标识',
  },
  { field: 'route', title: '路由地址' },
  {
    field: 'component',
    title: '组件',
  },
  {
    field: 'sort',
    title: '排序',
  },
  {
    field: 'is_hidden',
    slots: {
      default: ({ row }) => {
        const status = row.is_hidden;
        const enable = status === 2;
        const color = enable ? 'green' : 'red';
        const text = enable ? '是' : '否';
        return h(Tag, { color }, () => text);
      },
    },
    title: '是否菜单',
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
