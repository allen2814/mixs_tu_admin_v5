import type { ComedyAnimeRow } from '../comedyList/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getComedyAnimeListApi } from '#/api';

const animeKeyword = ref<string>('');
const fetching = ref<boolean>(false);

export const filterSchema = [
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
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '全一季',
          value: 1,
        },
        {
          label: '全一期',
          value: 2,
        },
        {
          label: '连续季',
          value: 3,
        },
      ],
    },
    fieldName: 'series_type',
    label: '系列类型',
  },
];
