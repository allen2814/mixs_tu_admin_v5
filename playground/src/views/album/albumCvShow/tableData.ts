import type { AlbumCvH5Info } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const columns = [
  {
    field: 'cv_name',
    title: '关联CV',
  },
  {
    field: 'lead_album_name',
    slots: {
      default: ({ row }: { row: AlbumCvH5Info }) => {
        if (!Array.isArray(row.lead_album_name)) {
          return '';
        }
        return h(
          'div',
          { class: 'flex flex-wrap' },
          row.lead_album_name.map((item: string) =>
            h(Tag, { class: 'mr-2', color: 'blue' }, item),
          ),
        );
      },
    },
    title: '主役剧集',
  },
  {
    field: 'support_album_name',
    slots: {
      default: ({ row }: { row: AlbumCvH5Info }) => {
        if (!Array.isArray(row.support_album_name)) {
          return '';
        }
        return h(
          'div',
          { class: 'flex flex-wrap' },
          row.support_album_name.map((item: string) =>
            h(Tag, { class: 'mr-2', color: 'blue' }, item),
          ),
        );
      },
    },
    title: '协役剧集',
  },
  {
    field: 'hot_album_name',
    slots: {
      default: ({ row }: { row: AlbumCvH5Info }) => {
        if (!Array.isArray(row.hot_album_name)) {
          return '';
        }
        return h(
          'div',
          { class: 'flex flex-wrap' },
          row.hot_album_name.map((item: string) =>
            h(Tag, { class: 'mr-2', color: 'blue' }, item),
          ),
        );
      },
    },
    title: '热播剧集',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }: { row: AlbumCvH5Info }) => {
        const origin = status === 1;
        const title = origin ? '正常' : '禁用';
        const color = origin ? '#c3d825' : '#00a497';
        return h(Tag, { color }, () => title);
      },
    },
    title: '状态',
  },
  {
    field: 'hot_comment_count',
    title: '评论数',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];

export const commentColumns = [
  {
    align: 'left',
    field: 'comment_id',
    title: '选择',
    type: 'checkbox',
    width: 100,
  },
  {
    cellRender: {
      name: 'CellBasicAlbumInfo',
    },
    field: 'name',
    title: '剧集',
  },
  {
    cellRender: {
      name: 'CellUserInfo',
    },
    field: 'user',
    title: '用户',
  },
  {
    field: 'content',
    title: '内容',
  },
  {
    field: 'original_content',
    title: '原文',
  },
  {
    cellRender: {
      failText: '虚拟',
      name: 'CellBadge',
      successText: '真实',
    },
    field: 'is_fake',
    title: '来源',
    width: 100,
  },
] as VxeGridProps['columns'];
