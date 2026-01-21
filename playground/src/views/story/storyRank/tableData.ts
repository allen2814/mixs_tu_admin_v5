import type { VxeGridProps } from '#/adapter/vxe-table';

import { searchSchemas } from './formData';

export const searchColumns = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'word',
    title: '搜索词',
  },
  {
    field: 'sort_order',
    slots: { default: 'edit_num' },
    title: '排序',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];

export const itemLists = [
  {
    columns: searchColumns,
    createUrl: '/novel/search/save',
    deleteUrl: '/novel/search/delete',
    editUrl: '/novel/search/update',
    id: 'id',
    key: 'story',
    params: {
      type: 2,
    },
    rowKey: 'id',
    schemas: searchSchemas,
    tab: '小说热搜',
    listUrl: '/novel/search/index',
  },
];
