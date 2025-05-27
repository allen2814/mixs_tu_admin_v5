import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = (init: () => void) =>
  [
    {
      cellRender: {
        name: 'CellUserInfo',
      },
      field: 'user',
      title: '用户',
    },
    {
      field: 'alias.alias_name',
      title: '别名',
    },
    {
      field: 'alias.product_name',
      title: '名称',
    },
    {
      field: 'alias.type_name',
      title: '类型',
    },
    {
      field: 'created_at',
      title: '创建时间',
    },
    {
      cellRender: {
        authCode: ['distribution:spread:status'],
        checkedChildren: '生效中',
        checkedValue: 0,
        id: 'id',
        name: 'CellStatusSwitch',
        path: 'distribution/spread/status',
        reload: init,
        unCheckedChildren: '已失效',
        unCheckedValue: 1,
      },
      field: 'status',
      title: '状态',
      width: 200,
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
    },
  ] as VxeGridProps['columns'];

export const drawerColumns = (init: () => void) => [
  {
    field: 'post_date',
    title: '日期',
  },
  {
    field: 'post_link',
    title: '链接',
  },
  {
    cellRender: {
      authCode: ['distribution:spread:status'],
      checkedChildren: '审核通过',
      checkedValue: 1,
      id: 'id',
      name: 'CellStatusSwitch',
      path: 'distribution/spread/backfill/status',
      reload: init,
      unCheckedChildren: '审核中',
      unCheckedValue: 0,
    },
    field: 'status',
    title: '状态',
    width: 200,
  },
];
