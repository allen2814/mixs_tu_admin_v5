import type { VxeGridProps } from '#/adapter/vxe-table';

import {
  albumSchemas,
  cvSchemas,
  hotSchemas,
  searchPlaySchemas,
  searchSchemas,
} from './formData';

export const cvColumns = [
  {
    field: 'cv.nickname',
    title: 'CV',
  },
  {
    field: 'sort_order',
    title: '排序',
  },
  {
    field: 'created_at',
    title: '添加时间',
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

export const albumColumns = [
  {
    field: 'album_name',
    formatter: ({ row }) => {
      if (!row.album) return '';
      return `${row.album.name} ${row.album.series_name}`;
    },
    title: '剧名',
  },
  {
    field: 'created_at',
    title: '添加时间',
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

export const hotColumns = [
  {
    field: 'name',
    title: '标签',
  },
  {
    field: 'created_at',
    title: '添加时间',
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
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];

export const searchPlayColumns = [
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
    columns: albumColumns,
    createUrl: '/album/rank/album/save',
    deleteUrl: '/album/rank/album/delete',
    editUrl: '/album/rank/album/update',
    id: 'album_id',
    key: 'album',
    rowKey: 'album_search_hot_id',
    schemas: albumSchemas,
    tab: '广播剧热搜',
    listUrl: '/album/rank/album/index',
  },
  {
    columns: cvColumns,
    createUrl: '/album/rank/cv/save',
    deleteUrl: '/album/rank/cv/delete',
    editUrl: '/album/rank/cv/update',
    id: 'cv',
    key: 'cv',
    rowKey: 'cv_search_hot_id',
    schemas: cvSchemas,
    tab: 'CV热搜',
    listUrl: '/album/rank/cv/index',
  },
  {
    columns: hotColumns,
    createUrl: '/app/tag/save',
    deleteUrl: '/app/tag/delete',
    editUrl: '/app/tag/update',
    id: 'hot',
    key: 'hot',
    rowKey: 'id',
    schemas: hotSchemas,
    tab: '热门标签',
    listUrl: '/app/tag/index',
  },
  {
    columns: searchColumns,
    createUrl: '/album/word/save',
    deleteUrl: '/album/word/delete',
    editUrl: '/album/word/update',
    id: 'search',
    key: 'word',
    omitArr: ['defSort'],
    omitSchemas: ['sort_order'],
    rowKey: 'id',
    schemas: searchSchemas,
    tab: '搜索框推荐',
    listUrl: '/album/word/index',
  },
  {
    columns: searchPlayColumns,
    createUrl: '/novel/search/save',
    deleteUrl: '/novel/search/delete',
    editUrl: '/novel/search/update',
    id: 'id',
    key: 'album_play',
    params: {
      type: 1,
    },
    rowKey: 'id',
    schemas: searchPlaySchemas,
    tab: '热播',
    listUrl: '/novel/search/index',
  },
];
