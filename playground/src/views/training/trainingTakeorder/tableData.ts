import type { TrainingTakeorderInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'title',
    fixed: 'left',
    title: '标题',
    width: 150,
  },
  {
    cellRender: {
      name: 'CellImage',
    },
    field: 'cover_url',
    title: '封面',
    width: 150,
  },
  {
    field: 'text',
    slots: {
      default: ({ row }: { row: TrainingTakeorderInfo }) => {
        return h(EllipsisText, { key: `text-${row.id}`, line: 3 }, row.text);
      },
    },
    title: '文稿',
    width: 350,
  },
  {
    field: 'remark',
    slots: {
      default: ({ row }: { row: TrainingTakeorderInfo }) => {
        return h(EllipsisText, { key: `text-${row.id}`, line: 3 }, row.remark);
      },
    },
    title: '备注',
    width: 300,
  },
  {
    field: 'author',
    title: '作者',
    width: 150,
  },
  {
    field: 'price',
    title: '单价',
    width: 150,
  },
  {
    field: 'sort',
    title: '排序',
    width: 150,
  },
  {
    field: 'word_limit_info',
    title: '字数',
    width: 150,
  },
  {
    field: 'created_at',
    title: '创建时间',
    width: 200,
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
    width: 300,
  },
];

export const tagsColumns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'id',
  },
  {
    field: 'tag_name',
    title: '标签名称',
  },
  {
    field: 'audio_url',
    slots: {
      default: 'audio_url',
    },
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];

export const soundColumns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'id',
  },
  {
    field: 'user_id',
    title: '用户id',
  },
  {
    field: 'audio_url',
    slots: {
      default: ({ row }: { row: TrainingTakeorderInfo }) => {
        return h(
          'audio',
          { key: `audio_url-${row.id}`, line: 3 },
          row.audio_url,
        );
      },
    },
  },
];
