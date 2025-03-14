import type { StoryInfo } from '../storyStory/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getStoryListApi, getUserUserListApi } from '#/api';

const fetching = ref(false);
const user_story_id = ref<string>('');
const user_id = ref<string>('');
export const filterSchema = [
  {
    component: 'Select',
    componentProps: () => {
      return {
        options: [
          {
            label: '真实',
            value: 0,
          },
          {
            label: '虚拟',
            value: 1,
          },
        ],
      };
    },
    fieldName: 'is_fake',
    label: '评论来源',
  },
  {
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: { items: StoryInfo[] }) => {
          return data.items?.map((item: StoryInfo) => ({
            label: item?.title,
            value: item?.user_story_id,
          }));
        },
        api: getStoryListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onSearch: useDebounceFn((value: string) => {
          user_story_id.value = value;
        }, 500),
        params: {
          user_story_id: user_story_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'user_story_id',
    label: '文章',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
  },
  {
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: { name: string; user_id: number }[]) => {
          return data.map((item: { name: string; user_id: number }) => ({
            label: item.name,
            value: item.user_id,
          }));
        },
        api: getUserUserListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onSearch: useDebounceFn((value: string) => {
          user_id.value = value;
        }, 500),
        params: {
          search_key: user_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'user_id',
    label: '用户',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
  },
];
