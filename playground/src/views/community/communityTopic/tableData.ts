import type { CommunityTopic } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

export const columns = (init: () => void) =>
  [
    {
      cellRender: {
        name: 'CellUserInfo',
      },
      field: 'user_info',
      title: '作者',
      width: '15%',
    },
    {
      cellRender: {
        name: 'CellTopicInfo',
      },
      field: 'info',
      title: '详情',
      width: '20%',
    },
    {
      field: 'content',
      slots: {
        default: ({
          row: { content, social_topic_id },
        }: {
          row: CommunityTopic;
        }) => {
          return h(
            EllipsisText,
            { key: `content-${social_topic_id}`, line: 3 },
            content,
          );
        },
      },
      title: '内容',
      width: '30%',
    },
    {
      field: 'type_id',
      slots: {
        default: ({ row }) => {
          const typeMap: { [key: string]: string } = {
            '1': '纯故事',
            '2': '纯剧集',
            '3': '纯笔记',
            '4': '带绑定的笔记',
          };
          const type =
            typeMap[row?.type_id as keyof typeof typeMap] || '未知类型';
          return h('span', {}, type);
        },
      },
      title: '话题类型',
      width: '10%',
    },
    {
      field: 'page_view',
      title: '浏览量',
      width: '10%',
    },
    {
      field: 'stat.good_num',
      sortable: true,
      title: '获赞量',
      width: '10%',
    },
    {
      field: 'stat.comment_num',
      sortable: true,
      title: '评论量',
      width: '10%',
    },
    {
      field: 'tags',
      title: '话题',
      width: '10%',
    },
    {
      cellRender: {
        authCode: ['social:topic:update'],
        checkedChildren: '发布',
        checkedValue: 1,
        id: 'social_topic_id',
        name: 'CellStatusSwitch',
        path: '/social/topic/update',
        reload: init,
        unCheckedChildren: '待发布',
        unCheckedValue: 0,
      },
      field: 'status',
      title: '状态',
      width: '10%',
    },
    {
      cellRender: {
        authCode: ['social:topic:top'],
        checkedChildren: '置顶',
        checkedValue: 1,
        fieldValue: 'is_top',
        id: 'social_topic_id',
        name: 'CellStatusSwitch',
        path: '/social/topic/topswitch',
        reload: init,
        unCheckedChildren: '不置顶',
        unCheckedValue: 0,
      },
      field: 'is_top',
      title: '置顶',
      width: '10%',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: '10%',
    },
  ] as VxeGridProps['columns'];
