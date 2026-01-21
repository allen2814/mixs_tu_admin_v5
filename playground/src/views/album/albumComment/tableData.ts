import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

export const columns = (init: () => void) =>
  [
    {
      cellRender: {
        name: 'CellBasicAlbumInfo',
      },
      field: 'name',
      title: '剧集',
      width: 200,
    },
    {
      field: 'sound_name',
      title: '章节',
      width: 200,
    },
    {
      cellRender: {
        name: 'CellUserInfo',
      },
      field: 'user',
      title: '用户',
      width: 200,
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
        successText: '真实',
      },
      field: 'is_fake',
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
        authCode: ['album:comment:filter'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'comment_id',
        name: 'CellStatusSwitch',
        path: 'album/comment/change/filter',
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
        authCode: ['album:comment:recommend'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'comment_id',
        name: 'CellStatusSwitch',
        path: '/album/comment/change/recommend',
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
        authCode: ['album:comment:top'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'comment_id',
        name: 'CellStatusSwitch',
        path: '/album/comment/change/top',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      field: 'is_top',
      title: '置顶',
      width: 100,
    },
    {
      cellRender: {
        authCode: ['user:user:lock'],
        checkedChildren: '是',
        checkedValue: -3,
        fieldValue: 'status',
        id: 'user_id',
        isDeep: true,
        name: 'CellStatusSwitch',
        path: '/user/user/comment/ban',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 1,
      },
      field: 'user.status',
      title: '禁言',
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
