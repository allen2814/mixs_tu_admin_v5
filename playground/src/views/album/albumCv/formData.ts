import type { AlbumGroupInfo } from '../albumGroup/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getAlbumGroupListApi } from '#/api';

const fetching = ref(false);
const org_id = ref<string>('');
export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'nickname',
    label: '昵称',
  },
  {
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: { items: AlbumGroupInfo[] }) => {
          return data.items?.map((item: AlbumGroupInfo) => ({
            label: item?.name,
            value: item?.org_id,
          }));
        },
        allowClear: true,
        api: getAlbumGroupListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          org_id.value = '';
        }, 500),
        onSearch: useDebounceFn((value: string) => {
          org_id.value = value;
        }, 500),
        params: {
          org_id: org_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'org_id',
    label: '组织',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
  },
];
