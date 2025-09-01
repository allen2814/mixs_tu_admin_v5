import type { AlbumInfo } from '../albumAlbum/typings';
import type { AlbumCvInfo } from '../albumCv/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getAlbumCvListApi, getAlbumListApi } from '#/api';

const fetching = ref(false);
const album_id = ref<string>('');
const cv_id = ref<string>('');

export const albumSchemas = [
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
    rules: 'required',
  },
];

export const cvSchemas = [
  {
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: { items: AlbumCvInfo[] }) => {
          return data.items?.map((item: AlbumCvInfo) => ({
            label: item?.info?.nickname,
            value: item?.cv_id,
          }));
        },
        allowClear: true,
        api: getAlbumCvListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          cv_id.value = '';
        }, 500),
        onSearch: useDebounceFn((value: string) => {
          cv_id.value = value;
        }, 500),
        params: {
          nickname: cv_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'cv_id',
    label: 'Cv',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
    rules: 'required',
  },
];

export const hotSchemas = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '标签',
    rules: 'required',
  },
];
export const searchSchemas = [
  {
    component: 'Input',
    fieldName: 'word',
    label: '搜索词',
    rules: 'required',
  },
];

export const searchPlaySchemas = [
  {
    component: 'Input',
    fieldName: 'word',
    label: '搜索词',
    rules: 'required',
  },
  {
    component: 'InputNumber',
    fieldName: 'sort_order',
    label: '排序',
    rules: 'required',
  },
];
