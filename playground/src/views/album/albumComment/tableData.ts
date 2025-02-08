import type { AlbumCommentInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge } from 'ant-design-vue';

export const columns = [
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
    field: 'sound_name',
    title: '章节',
  },
  {
    field: 'is_fake',
    slots: {
      default: ({ row: { is_fake } }: { row: AlbumCommentInfo }) => {
        const color = is_fake === 1 ? 'red' : 'green';
        const texts = is_fake === 1 ? '虚拟' : '真实';
        return h(Badge, { color, text: texts });
      },
    },
    title: '来源',
    width: 100,
  },
  {
    field: 'created_at',
    title: '时间',
  },
  {
    cellRender: {
      checkedChildren: '是',
      checkedValue: 1,
      id: 'comment_id',
      name: 'CellStatusSwitch',
      path: 'album/comment/change/filter',
      // reload: init,
      unCheckedChildren: '否',
      unCheckedValue: 0,
    },
    field: 'is_filter_content',
    title: '过滤',
    width: 100,
  },
  {
    cellRender: {
      checkedChildren: '是',
      checkedValue: 1,
      id: 'comment_id',
      name: 'CellStatusSwitch',
      path: '/album/comment/change/recommend',
      // reload: init,
      unCheckedChildren: '否',
      unCheckedValue: 0,
    },
    field: 'is_recom',
    title: '推荐',
    width: 100,
  },
  {
    cellRender: {
      checkedChildren: '是',
      checkedValue: 1,
      id: 'comment_id',
      name: 'CellStatusSwitch',
      path: '/album/comment/change/top',
      // reload: init,
      unCheckedChildren: '否',
      unCheckedValue: 0,
    },
    field: 'is_top',
    title: '置顶',
    width: 100,
  },
  {
    cellRender: {
      checkedChildren: '是',
      checkedValue: -3,
      fieldValue: 'status',
      id: 'user_id',
      isDeep: true,
      name: 'CellStatusSwitch',
      path: '/user/user/comment/ban/',
      // reload: init,
      unCheckedChildren: '否',
      unCheckedValue: 1,
    },
    field: 'user.status',
    title: '禁言',
    width: 100,
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
    width: 100,
  },
] as VxeGridProps['columns'];
