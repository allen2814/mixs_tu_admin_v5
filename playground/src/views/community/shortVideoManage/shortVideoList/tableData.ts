import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { renderTag } from '#/views/common/tag';

const statusTextMap: Record<string, string> = {
  '-1': '审核未通过',
  '0': '待审核',
  '1': '审核通过',
};

const statusColorMap: Record<string, string> = {
  '-1': 'error',
  '0': 'warning',
  '1': 'success',
};

export const columns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'ID',
    width: 80,
  },
  {
    field: 'title',
    title: '标题',
    width: '12%',
  },
  {
    field: 'content',
    slots: {
      default: ({ row }) => {
        return h(
          EllipsisText,
          { key: `content-${row.id}`, line: 2 },
          row.content,
        );
      },
    },
    title: '内容',
    width: '15%',
  },
  {
    field: 'user_id',
    title: '发布用户ID',
    width: 110,
  },
  {
    field: 'video_url',
    slots: { default: 'video' },
    title: '视频',
    width: 90,
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }) => {
        return renderTag(status, statusTextMap, statusColorMap);
      },
    },
    title: '审核状态',
    width: 110,
  },
  {
    field: 'is_hot',
    formatter: ({ row }) => (row.is_hot === 1 ? '是' : '否'),
    title: '热门',
    width: 70,
  },
  {
    field: 'is_top',
    formatter: ({ row }) => (row.is_top === 1 ? '是' : '否'),
    title: '置顶',
    width: 70,
  },
  {
    field: 'sort_order',
    sortable: true,
    title: '排序',
    width: 80,
  },
  {
    field: 'album_id',
    title: '关联剧集ID',
    width: 110,
  },
  {
    field: 'tags',
    title: '标签',
    width: '10%',
  },
  {
    field: 'created_at',
    sortable: true,
    title: '创建时间',
    width: '12%',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 180,
  },
];
