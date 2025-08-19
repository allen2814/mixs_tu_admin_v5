import type { StoryInfo } from '../storyStory/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getStoryListApi } from '#/api';

const user_story_id = ref<string>('');
const fetching = ref<boolean>(false);

export const filterSchema = [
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
        allowClear: true,
        api: getStoryListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          user_story_id.value = '';
        }, 500),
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
    label: '小说',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
  },
];
