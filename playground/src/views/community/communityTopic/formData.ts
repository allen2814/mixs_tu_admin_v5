import type { CommunityTopiclistInfo } from '../communityTopiclist/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getCommunityTopiclistListApi } from '#/api';
import { createDateRangePickerProps, getDefaultDateRange } from '#/utils';

const fetching = ref(false);
const name = ref('');

export const filterSchema = [
  {
    component: 'RangePicker',
    componentProps: createDateRangePickerProps(190),
    defaultValue: getDefaultDateRange('last7Days'),
    fieldName: 'date',
    label: '发布日期',
  },
  {
    component: 'Input',
    fieldName: 'social_topic_id',
    label: '笔记ID',
  },
  {
    component: 'Input',
    fieldName: 'title',
    label: '标题',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '已发布', value: 1 },
        { label: '未发布', value: 0 },
      ],
    },
    fieldName: 'status',
    label: '发布状态',
  },
  {
    component: 'InputNumber',
    fieldName: 'good_num',
    label: '获赞量',
  },
  {
    component: 'InputNumber',
    fieldName: 'comment_num',
    label: '评论量',
  },
  {
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: { items: CommunityTopiclistInfo[] }) => {
          return data.items?.map((item: CommunityTopiclistInfo) => ({
            label: `${item?.name}`,
            value: item?.id,
          }));
        },
        allowClear: true,
        api: getCommunityTopiclistListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          name.value = '';
        }, 500),
        onSearch: useDebounceFn((value: string) => {
          name.value = value;
        }, 500),
        params: {
          name: name.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'tag_id',
    label: '话题',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
  },
];
