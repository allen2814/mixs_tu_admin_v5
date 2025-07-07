import type { AlbumInfo } from '#/views/album/albumAlbum/typings';

import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getAlbumListApi } from '#/api';

export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '剧集',
  },
];

const schemasOth = [
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
        {
          label: '否',
          value: 2,
        },
      ],
    },
    defaultValue: 2,
    fieldName: 'singleton',
    label: '单次执行',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        {
          label: '启用',
          value: 1,
        },
        {
          label: '停用',
          value: 2,
        },
      ],
    },
    defaultValue: 1,
    fieldName: 'status',
    label: '状态',
  },
  {
    component: 'Textarea',
    fieldName: 'remark',
    label: '备注',
  },
];

export const schemas = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '任务名称',
    rules: 'required',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '命令任务',
          value: 1,
        },
        {
          label: '类任务',
          value: 2,
        },
        {
          label: 'URL任务',
          value: 3,
        },
        {
          label: 'PHP脚本任务',
          value: 4,
        },
      ],
    },
    defaultValue: 1,
    fieldName: 'type',
    label: '任务类型',
    rules: 'required',
  },
  {
    component: 'Textarea',
    fieldName: 'target',
    label: '调用目标',
    rules: 'required',
  },
  {
    component: 'Input',
    defaultValue: '* * * * *',
    fieldName: 'rule',
    label: '定时规则',
    rules: 'required',
  },
  {
    component: 'Textarea',
    fieldName: 'parameter',
    label: '任务参数',
  },
  ...schemasOth,
];

const custom_id = ref('');
const fetching = ref(false);

export const customSchemas = [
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
          custom_id.value = '';
        }, 500),
        onSearch: useDebounceFn((value: string) => {
          custom_id.value = value;
        }, 500),
        params: {
          keyword: custom_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'custom_id',
    label: '剧集',
    renderComponentContent: () => {
      return {
        notFoundContent: fetching.value ? h(Spin) : undefined,
      };
    },
    rules: 'required',
  },
  {
    component: 'Input',
    componentProps: {
      disabled: true,
    },
    defaultValue: '* * * * *',
    fieldName: 'rule',
    label: '定时规则',
    rules: 'required',
  },
  {
    component: 'InputNumber',
    componentProps: {
      min: 1,
    },
    fieldName: 'min',
    label: '最小值',
    rules: 'required',
  },
  {
    component: 'InputNumber',
    fieldName: 'max',
    label: '最大值',
    rules: 'required',
  },
  ...schemasOth,
];
