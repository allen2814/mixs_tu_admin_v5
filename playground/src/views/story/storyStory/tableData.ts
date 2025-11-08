import type { StoryInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { renderTag } from '#/views/common/tag';

export const columns = (init: () => void) =>
  [
    {
      cellRender: { name: 'CellStoryInfo' },
      field: 'info',
      fixed: 'left',
      title: '小说详情',
      width: '20%',
    },
    {
      field: 'recommend_title',
      slots: {
        default: ({
          row: { recommend_title, user_story_id },
        }: {
          row: StoryInfo;
        }) => {
          return h(
            EllipsisText,
            { key: `recommend-${user_story_id}`, line: 3 },
            recommend_title,
          );
        },
      },
      title: '推荐标语',
      width: '20%',
    },
    {
      field: 'summary',
      slots: {
        default: ({ row: { summary, user_story_id } }: { row: StoryInfo }) => {
          return h(
            EllipsisText,
            { key: `summary-${user_story_id}`, line: 3 },
            summary,
          );
        },
      },
      title: '简介',
      width: '15%',
    },
    {
      field: 'keywords',
      slots: {
        default: 'keywords',
      },
      title: '关键词',
      width: '15%',
    },
    {
      field: 'source',
      formatter: ({ row: { source } }: { row: StoryInfo }) => {
        if (!source) return '';
        return source?.name;
      },
      title: '来源',
      width: '15%',
    },
    {
      field: 'preview',
      slots: {
        default: ({ row: { review } }: { row: StoryInfo }) => {
          const textMap = {
            1: '通过',
            2: '未通过',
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
      width: '15%',
    },
    {
      cellRender: { name: 'CellBasicParagraphs' },
      field: 'contract',
      title: '签约类型',
      width: '15%',
    },
    // {
    //   cellRender: {
    //     failText: '否',
    //     name: 'CellBadge',
    //     propsValue: 0,
    //     successText: '是',
    //   },
    //   field: 'is_hot',
    //   title: '是否热门',
    //   width: '5%',
    // },
    // {
    //   cellRender: {
    //     failText: '否',
    //     name: 'CellBadge',
    //     propsValue: 0,
    //     successText: '是',
    //   },
    //   field: 'ahead',
    //   title: '是否抢先',
    //   width: '5%',
    // },
    {
      field: 'sort_order',
      slots: { default: 'edit_num' },
      title: '排序',
      width: '10%',
    },
    {
      field: 'album_name',
      title: '关联剧集',
      width: '15%',
    },
    {
      field: 'created_at',
      sortable: true,
      title: '创建时间',
      width: '15%',
    },
    {
      cellRender: {
        authCode: ['social:story:update', 'social:story:status'],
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
      width: '15%',
    },
    // {
    //   cellRender: {
    //     authCode: ['social:story:update', 'social:story:spread'],
    //     checkedChildren: '是',
    //     checkedValue: 1,
    //     fieldValue: 'spread_status',
    //     id: 'user_story_id',
    //     name: 'CellStatusSwitch',
    //     path: '/social/story/spread',
    //     reload: init,
    //     unCheckedChildren: '否',
    //     unCheckedValue: 2,
    //   },
    //   field: 'spread_status',
    //   title: '是否推广',
    // },
    {
      cellRender: {
        authCode: ['social:story:update', 'social:story:fav'],
        checkedChildren: '开启',
        checkedValue: 1,
        fieldValue: 'value',
        id: 'user_story_id',
        name: 'CellStatusSwitch',
        path: '/novel/novel/fav',
        reload: init,
        unCheckedChildren: '关闭',
        unCheckedValue: 2,
      },
      field: 'value',
      title: '仅书架',
      width: '15%',
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: '20%',
    },
  ] as VxeGridProps['columns'];
