import type { AlbumInfo } from '#/views/album/albumAlbum/typings';
import type { BaseSelectMap } from '#/views/common/typings';
import type { UserUserInfo } from '#/views/user/userUser/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import {
  getAlbumSelectListApi,
  getAlbumSortListApi,
  getStorySortListApi,
  getUserUserListApi,
} from '#/api';

export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'search_key',
    label: '文章名',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'author_name',
    label: '作者',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'is_vip',
    label: 'VIP',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '发布', value: 1 },
        { label: '下架', value: 0 },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        {
          label: '推广',
          value: 1,
        },
        {
          label: '不推广',
          value: 2,
        },
      ],
      placeholder: '请选择',
    },
    fieldName: 'spread_status',
    label: '是否推广',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'is_hot',
    label: '热门',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'ahead',
    label: '抢先',
  },
];

const user_id = ref<number>(0);
const album_id = ref<number>(0);
const fetching = ref<boolean>(false);
export const createStorySchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'title',
    label: '标题',
    rules: 'required',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'recommend_title',
    label: '推荐标语',
  },
  {
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: UserUserInfo[]) => {
          return data?.map((item: UserUserInfo) => ({
            label: item?.lable,
            value: item?.user_id,
          }));
        },
        api: getUserUserListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onSearch: useDebounceFn((e: number) => {
          user_id.value = e;
        }, 500),
        params: {
          search_key: user_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'user_id',
    label: '关联创作者',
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
        afterFetch: (data: { items: AlbumInfo[] }) => {
          return data.items?.map((item: AlbumInfo) => ({
            label: item?.album_name,
            value: item?.album_id,
          }));
        },
        api: getAlbumSelectListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onSearch: useDebounceFn((e: number) => {
          album_id.value = e;
        }, 500),
        params: {
          keyword: album_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'album_id',
    label: '关联剧集',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
  },
  {
    component: 'Input',
    fieldName: 'author.nickname',
    label: '作者',
    required: true,
  },
  {
    component: 'ApiSelect',
    componentProps: {
      afterFetch: (data: { items: AlbumInfo[] }) => {
        return data.items?.map((item: AlbumInfo) => ({
          label: item?.album_name,
          value: item?.album_id,
        }));
      },
      api: getStorySortListApi,
      labelField: 'name',
      resultField: 'items',
      valueField: 'parent_id',
    },
    field: 'user_story_sort_id',
    label: '上级分类',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        { label: '连载中', value: 2 },
        { label: '已完结', value: 1 },
      ],
    },
    defaultValue: 1,
    fieldName: 'info.status',
    label: '剧集状态',
    rules: 'required',
  },
  {
    component: 'RadioGroup',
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
          label: '多季',
          value: 3,
        },
      ],
    },
    defaultValue: 1,
    fieldName: 'info.series_type',
    label: '系列类型',
    rules: 'required',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        { label: '原创', value: 1 },
        { label: '转载', value: 2 },
      ],
    },
    defaultValue: 1,
    fieldName: 'info.origin',
    label: '创作类型',
    rules: 'required',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
    },
    defaultValue: 0,
    fieldName: 'info.is_vip',
    label: 'VIP专享',
    rules: 'required',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
    },
    defaultValue: 1,
    fieldName: 'info.is_new',
    label: '是否新品',
    rules: 'required',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
    },
    defaultValue: 1,
    fieldName: 'info.is_exclusive',
    label: '是否独播',
    rules: 'required',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        {
          label: '清水',
          value: 1,
        },
        {
          label: '擦边',
          value: 2,
        },
        {
          label: '严重',
          value: 3,
        },
      ],
    },
    defaultValue: 1,
    fieldName: 'info.sensitivity',
    label: '敏感度',
    rules: 'required',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
    },
    defaultValue: 1,
    fieldName: 'info.is_commercial',
    label: '是否商用',
    rules: 'required',
  },
  {
    component: 'ApiSelect',
    componentProps: {
      afterFetch: (data: BaseSelectMap[]) => {
        return data.map((item: BaseSelectMap) => ({
          label: item.name,
          value: item.id,
        }));
      },
      api: getAlbumSortListApi,
    },
    fieldName: 'info.album_sort_id',
    label: '剧集分类',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'name',
    label: '原著作者',
  },
  {
    component: 'Textarea',
    componentProps: {
      allowClear: true,
      autoSize: { maxRows: 7, minRows: 4 },
      showCount: true,
    },
    fieldName: 'info.intro',
    label: '简介',
  },
];
