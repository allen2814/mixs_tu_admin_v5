import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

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
      title: '内容',
      width: '35%',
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
    },
    {
      field: 'sort_order',
      title: '排序',
    },
    {
      field: 'tags',
      title: '标签',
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
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
    },
  ] as VxeGridProps['columns'];
