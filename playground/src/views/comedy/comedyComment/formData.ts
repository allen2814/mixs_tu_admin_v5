import type { ComedyAnimeRow, ComedyEpisodeRow } from '../comedyList/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import {
  getComedyAnimeListApi,
  getComedyEpisodeListApi,
  getUserUserListApi,
} from '#/api';

const fetching = ref(false);
const animeKeyword = ref<string>('');
const user_id = ref<string>('');

export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'search_key',
    label: '关键词',
  },
  {
    component: 'Select',
    componentProps: () => {
      return {
        allowClear: true,
        options: [
          { label: '真实', value: 1 },
          { label: '虚拟', value: 2 },
        ],
      };
    },
    fieldName: 'type_id',
    label: '评论来源',
  },
  {
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: {
          items?: ComedyAnimeRow[];
          list?: ComedyAnimeRow[];
        }) => {
          const items = data.items ?? data.list ?? [];
          return items.map((item: ComedyAnimeRow) => ({
            label: `${item?.info?.name ?? item?.name ?? ''}${item?.info?.series_name ?? item?.series_name ?? ''}`,
            value: item.id,
          }));
        },
        allowClear: true,
        api: getComedyAnimeListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          animeKeyword.value = '';
        }, 500),
        onSearch: useDebounceFn((value: string) => {
          animeKeyword.value = value;
        }, 500),
        params: {
          name: animeKeyword.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'anime_id',
    label: '漫剧',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
  },
  {
    component: 'ApiSelect',
    componentProps: (formModel: { anime_id?: number }) => {
      if (!formModel.anime_id) {
        return {
          afterFetch: () => [],
        };
      }
      return {
        afterFetch: (data: {
          items?: ComedyEpisodeRow[];
          list?: ComedyEpisodeRow[];
        }) => {
          const items = data.items ?? data.list ?? [];
          return items.map((item: ComedyEpisodeRow) => ({
            label: item.title,
            value: item.id,
          }));
        },
        api: getComedyEpisodeListApi,
        filterOption: false,
        immediate: false,
        notFoundContent: fetching.value ? undefined : null,
        params: {
          anime_id: formModel.anime_id,
          page: 1,
          pageSize: 500,
        },
        showSearch: true,
      };
    },
    fieldName: 'episode_id',
    label: '选集',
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
        allowClear: true,
        api: getUserUserListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          user_id.value = '';
        }, 500),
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
