import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { renderTag } from '#/views/common/tag';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'title',
    title: '标题',
  },
  {
    field: 'content',
    slots: {
      default: ({ row }) => {
        const text = row.content || '';
        return h(EllipsisText, { key: `content-${row.id}`, line: 3 }, text);
      },
    },
    title: '内容',
  },
  {
    field: 'send_type',
    formatter: ({ row }) => {
      return row.send_type === 'now' ? '立即发送' : '定时发送';
    },
    title: '发送类型',
  },
  {
    field: 'send_time',
    title: '定时发送时间',
  },
  {
    field: 'send_channel',
    formatter: ({ row }) => {
      const arr = row.channels?.map((item: any) => item.channel_id);
      if (arr.includes(1) && arr.includes(2)) {
        return '站内信,push';
      }
      if (arr.includes(1)) {
        return '站内信';
      }
      if (arr.includes(2)) {
        return 'push';
      }
      return '';
    },
    title: '发送渠道',
  },
  {
    field: 'expire_time',
    title: '定时下架时间',
  },
  {
    field: 'message_type',
    formatter: ({ row }) => {
      return row.message_type === 'system' ? '系统通知' : '用户通知';
    },
    slots: {
      default: ({ row }) => {
        const colorMap = {
          album_player: '#38b48b',
          h5: '#cd5e3c',
          home: '#dccb18',
          novel_details: '#e60033',
          work_detail: '#dccb18',
        };
        const textMap = {
          album_player: '播放页',
          h5: 'H5页面',
          home: '首页',
          novel_details: '小说阅读页',
          work_detail: '剧集详情',
        };
        return renderTag(row.message_type, textMap, colorMap);
      },
    },
    title: '消息类型',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];

export const treeColumns: VxeGridProps['columns'] = [
  {
    field: 'channel_id',
    formatter: ({ row }) => {
      return row.channel_id === 1 ? '站内信' : 'push';
    },
    title: '类型',
  },
  {
    field: 'is_all_user',
    formatter: ({ row }) => {
      return row.is_all_user === 1 ? '是' : '否';
    },
    title: '是否全部用户',
  },
  {
    field: 'total_user_count',
    title: '预估接收用户数',
  },
  {
    field: 'success_count',
    title: '成功发送用户数',
  },
  {
    field: 'fail_count',
    title: '失败发送用户数',
  },
];
