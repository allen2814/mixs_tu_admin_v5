import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    cellRender: {
      name: 'CellUserInfo',
    },
    field: 'user_info',
    fixed: 'left',
    title: '用户信息',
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
] as VxeGridProps['columns'];
