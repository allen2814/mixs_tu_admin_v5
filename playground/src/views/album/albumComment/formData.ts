import type { AlbumInfo, AlbumSound } from '../albumAlbum/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import {
  getAlbumListApi,
  getAlbumSoundListApi,
  getUserUserListApi,
} from '#/api';

const fetching = ref(false);
const album_id = ref<string>('');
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
    component: 'ApiSelect',
    componentProps: (formModel: { album_id: number }) => {
      if (!formModel.album_id) {
        return {
          afterFetch: () => {
            return [];
          },
        };
      }
      return {
        afterFetch: (data: AlbumSound[]) => {
          return data.map((item: AlbumSound) => ({
            label: item.info?.name,
            value: item.info?.album_sound_id,
          }));
        },
        api: getAlbumSoundListApi,
        filterOption: false,
        immediate: false,
        notFoundContent: fetching.value ? undefined : null,
        params: { album_id: formModel.album_id },
        showSearch: true,
      };
    },
    fieldName: 'album_sound_id',
    label: '评论章节',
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
