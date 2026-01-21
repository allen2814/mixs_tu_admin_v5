import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = [
  {
    field: 'name',
    title: '推荐位名称',
    treeNode: true,
  },
  {
    field: 'sign',
    title: '推荐位标识',
  },
  {
    field: 'sort_order',
    slots: { default: 'edit_num' },
    title: '排序',
  },
  {
    field: 'size',
    formatter: ({ row }) => {
      // eslint-disable-next-line unicorn/explicit-length-check
      if (!row.size) {
        return '';
      }
      return `${row.size.width}/${row.size.height}`;
    },
    title: '图片宽高',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
