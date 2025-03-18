import type { AlbumFeaturedItem } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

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
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];

export const featuredColumns = (fieldMap: VxeGridProps['columns']) =>
  [
    {
      field: 'category_name',
      title: '所属分类',
    },
    ...(fieldMap || []),
    {
      cellRender: {
        name: 'CellImage',
      },
      field: 'thumb_url',
      title: '图片',
      width: '10%',
    },
    {
      field: 'status',
      slots: {
        default: ({ row }: { row: AlbumFeaturedItem }) => {
          const text = row.status === 1 ? '正常' : '关闭';
          const color = row.status === 1 ? 'green' : 'red';
          return h(Tag, { color }, () => text);
        },
      },
      title: '状态',
    },
    {
      field: 'description',
      title: '备注',
      width: '20%',
    },
    {
      field: 'date',
      slots: {
        default: ({ row }: { row: AlbumFeaturedItem }) => {
          return h('div', { class: 'text-center' }, [
            h('div', {}, [
              h('span', { class: 'text-gray-400' }, '生效时间: '),
              h('span', { class: 'whitespace-pre-wrap' }, row.start_time),
            ]),
            h('div', {}, [
              h('span', { class: 'text-gray-400' }, '失效时间: '),
              h('span', { class: 'whitespace-pre-wrap' }, row.end_time),
            ]),
          ]);
        },
      },
      title: '有效时间',
      width: '16%',
    },
    {
      field: 'sort_order',
      slots: { default: 'edit_num' },
      title: '排序',
      width: '12%',
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: '15%',
    },
  ] as VxeGridProps['columns'];
