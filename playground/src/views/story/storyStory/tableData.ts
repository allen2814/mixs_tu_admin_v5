import type { StoryInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderTag } from '#/views/common/tag';

export const columns = (platformType: string, init: () => void) =>
  [
    {
      cellRender: { name: 'CellStoryInfo' },
      field: 'info',
      title: '文章详情',
      width: '21%',
    },
    {
      field: 'recommend_title',
      title: '推荐标语',
      width: '8%',
    },
    {
      field: 'summary',
      title: '简介',
      width: '10%',
    },
    {
      field: 'keywords',
      slots: {
        default: 'keywords',
      },
      title: '关键词',
      width: '8%',
    },
    {
      field: 'source',
      formatter: ({ row: { source } }: { row: StoryInfo }) => {
        if (!source) return '';
        return source?.name;
      },
      title: '来源',
      width: '5%',
    },
    {
      field: 'preview',
      slots: {
        default: ({ row: { review } }: { row: StoryInfo }) => {
          const textMap = {
            1: '审核通过',
            2: '审核未通过',
            3: '审核中',
          };
          const colorMap = {
            1: 'success',
            2: 'error',
            3: 'processing',
          };
          return renderTag(review, textMap, colorMap);
        },
      },
      title: '审核状态',
      width: '8%',
    },
    {
      cellRender: {
        failText: '否',
        name: 'CellBadge',
        propsValue: 0,
        successText: '是',
      },
      field: 'is_hot',
      title: '是否热门',
      width: '5%',
    },
    {
      cellRender: {
        failText: '否',
        name: 'CellBadge',
        propsValue: 0,
        successText: '是',
      },
      field: 'ahead',
      title: '是否抢先',
      width: '5%',
    },
    {
      cellRender: {
        failText: '否',
        name: 'CellBadge',
        propsValue: 0,
        successText: '是',
      },
      field: 'ahead',
      title: '排序',
      width: '5%',
    },
    {
      cellRender: {
        checkedChildren: '上架',
        checkedValue: '1',
        id: 'user_story_id',
        isString: true,
        name: 'CellStatusSwitch',
        path: '/social/story/change/status',
        reload: init,
        unCheckedChildren: '下架',
        unCheckedValue: '0',
      },
      field: 'status',
      title: '是否上架',
      width: '5%',
    },
    {
      cellRender: {
        checkedChildren: '是',
        checkedValue: 1,
        fieldValue: 'spread_status',
        id: 'album_id',
        name: 'CellStatusSwitch',
        path: '/social/story/spread',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 2,
      },
      field: 'spread_status',
      title: '是否推广',
      width: '5%',
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: '15%',
    },
  ] as VxeGridProps['columns'];
