import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = (init: () => void) =>
  [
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
      cellRender: {
        checkedChildren: '启用',
        checkedValue: 1,
        fieldValue: 'status',
        id: 'id',
        name: 'CellStatusSwitch',
        path: '/system/user/changeStatus',
        reload: init,
        unCheckedChildren: '禁用',
        unCheckedValue: 2,
      },
      field: 'status',
      title: '状态',
    },
    {
      field: 'created_at',
      title: '创建时间',
      width: '15%',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: '20%',
    },
  ] as VxeGridProps['columns'];
