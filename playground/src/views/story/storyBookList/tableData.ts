import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = (init: () => void) =>
  [
    {
      field: 'id',
      title: 'ID',
      width: 80,
    },
    {
      field: 'title',
      minWidth: 140,
      title: '书单标题',
    },
    {
      field: 'remark',
      minWidth: 200,
      title: '书单简介',
    },
    {
      field: 'sort',
      formatter: ({ row }) => row.sort?.name ?? '-',
      title: '分类',
      width: 100,
    },
    {
      field: 'user',
      formatter: ({ row }) => row.user?.nickname ?? '-',
      title: '作者',
      width: 160,
    },
    {
      field: 'story_count',
      title: '数量',
      width: 140,
    },
    {
      field: 'story_collect',
      title: '收藏数量',
      width: 140,
    },
    {
      field: 'status',
      formatter: ({ row }) => {
        const map: Record<number, string> = { 1: '是', 2: '否' };
        return map[row.status] ?? '-';
      },
      title: '是否仅书架',
      width: 100,
    },
    {
      cellRender: {
        authCode: ['novel:story_list_info:change'],
        checkedChildren: '是',
        checkedValue: 1,
        fieldValue: 'is_rec',
        id: 'id',
        name: 'CellStatusSwitch',
        path: '/novel/story_list_info/change',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 2,
      },
      field: 'is_rec',
      title: '是否推荐',
      width: 120,
    },
    {
      field: 'created_at',
      title: '创建时间',
      width: 170,
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: 280,
    },
  ] as VxeGridProps['columns'];
