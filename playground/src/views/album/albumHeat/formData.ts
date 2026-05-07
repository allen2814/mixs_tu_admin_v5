import type { AlbumInfo } from '../albumAlbum/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getAlbumListApi } from '#/api';

const album_id = ref<string>('');
const fetching = ref<boolean>(false);

export const filterSchema = [
  {
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: { items: AlbumInfo[] }) => {
          return data.items?.map((item: AlbumInfo) => ({
            label: `${item?.info?.name}${item?.info?.series_name}`,
            value: item?.info?.album_id,
          }));
        },
        allowClear: true,
        api: getAlbumListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          album_id.value = '';
        }, 500),
        onSearch: useDebounceFn((value: string) => {
          album_id.value = value;
        }, 500),
        params: {
          keyword: album_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'album_id',
    label: '剧集',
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
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '广播剧',
          value: 1,
        },
        {
          label: '有声剧',
          value: 2,
        },
      ],
    },
    fieldName: 'type',
    label: '类型',
  },
];
