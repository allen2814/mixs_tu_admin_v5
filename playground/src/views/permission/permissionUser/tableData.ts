import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns: VxeGridProps['columns'] = [
  {
    cellRender: { name: 'CellAvatar' },
    field: 'avatar',
    title: '头像',
  },
  {
    field: 'username',
    title: '用户名',
  },
  {
    field: 'nickname',
    title: '昵称',
  },
  {
    field: 'phone',
    title: '手机',
  },
  {
    field: 'email',
    title: '邮箱',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
