import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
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
] as VxeGridProps['columns'];
