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
      width: '10%',
    },
    {
      cellRender: { name: 'CellBasicParagraphs' },
      field: 'contract',
      title: '签约类型',
      width: '15%',
    },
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
      field: 'is_contract',
      slots: {
        default: ({ row: { is_contract } }: { row: StoryInfo }) => {
          const textMap = {
            1: '已签约',
            2: '未签约',
          };
          const colorMap = {
            1: 'success',
            2: 'warning',
          };
          return renderTag(is_contract, textMap, colorMap);
        },
      },
      title: '签约状态',
      width: '10%',
    },
    {
      field: 'serial_status',
      slots: {
        default: ({ row: { serial_status } }: { row: StoryInfo }) => {
          const textMap = {
            1: '连载中',
            2: '已完结',
          };
          const colorMap = {
            1: 'processing',
            2: 'success',
          };
          return renderTag(serial_status, textMap, colorMap);
        },
      },
      title: '连载状态',
      width: '10%',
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
      width: '10%',
    },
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
      field: 'is_fav_read',
      title: '仅书架',
      width: '10%',
    },
    {
      cellRender: {
        authCode: ['social:story:adapt'],
        checkedChildren: '开启',
        checkedValue: 1,
        fieldValue: 'value',
        id: 'user_story_id',
        name: 'CellStatusSwitch',
        path: '/novel/novel/adapt',
        reload: init,
        unCheckedChildren: '关闭',
        unCheckedValue: 2,
      },
      field: 'is_adapt',
      title: '漫剧改编',
      width: '10%',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: '20%',
    },
  ] as VxeGridProps['columns'];
