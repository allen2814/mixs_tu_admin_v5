import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

export const columns = (init: () => void) =>
  [
    {
      field: 'anime_name',
      slots: { default: 'colAnime' },
      title: '漫剧',
      width: 280,
    },
    {
      field: 'episode_title',
      slots: {
        default: ({ row }) => row.episode_title || row.sound_name || '—',
      },
      title: '选集',
      width: 200,
    },
    {
      field: 'user_id',
      slots: { default: 'colUser' },
      title: '用户',
      width: 200,
    },
    {
      field: 'title',
      title: '标题',
      width: 140,
    },
    {
      field: 'content',
      slots: {
        default: ({ row }) => {
          return h(
            EllipsisText,
            { key: `content-${row.comment_id}`, line: 3 },
            row.content,
          );
        },
      },
      title: '内容',
      width: 200,
    },
    {
      field: 'original_content',
      slots: {
        default: ({ row }) => {
          return h(
            EllipsisText,
            { key: `original_content-${row.comment_id}`, line: 3 },
            row.original_content,
          );
        },
      },
      title: '原文',
      width: 200,
    },
    {
      cellRender: {
        failText: '虚拟',
        name: 'CellBadge',
        propsValue: 2,
        successText: '真实',
      },
      field: 'type_id',
      title: '来源',
      width: 100,
    },
    {
      field: 'created_at',
      title: '时间',
      width: 200,
    },
    {
      cellRender: {
        authCode: ['comedy:comment:filter'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'comment_id',
        name: 'CellStatusSwitch',
        path: '/behavior/episode/comment/change/filter',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      field: 'is_filter_content',
      title: '过滤',
      width: 100,
    },
    {
      cellRender: {
        authCode: ['comedy:comment:recommend'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'comment_id',
        name: 'CellStatusSwitch',
        path: '/behavior/episode/comment/change/recommend',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      field: 'is_recom',
      title: '推荐',
      width: 100,
    },
    {
      cellRender: {
        authCode: ['comedy:comment:top'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'comment_id',
        name: 'CellStatusSwitch',
        path: '/behavior/episode/comment/change/top',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      field: 'is_top',
      title: '置顶',
      width: 100,
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: 200,
    },
  ] as VxeGridProps['columns'];
