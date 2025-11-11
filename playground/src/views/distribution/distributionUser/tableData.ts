import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: '姓名',
          value: 'real.real_name',
        },
        {
          label: '手机',
          value: 'mobile',
        },
        {
          label: '用户ID',
          value: 'real.user_id',
        },
      ],
    },
    field: 'spread.nickname',
    title: '达人信息',
    width: 200,
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'mobile',
    title: '手机号',
  },
  {
    field: 'info',
    slots: {
      default: 'info',
    },
    title: '实名信息',
  },
  {
    field: 'action',
    slots: {
      default: 'action',
    },
    title: '操作',
  },
] as VxeGridProps['columns'];
