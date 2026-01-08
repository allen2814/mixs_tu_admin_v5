import { h, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Spin } from 'ant-design-vue';

import { getStorySourceListApi } from '#/api';

const source_id = ref('');
const fetching = ref(false);

export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'search_key',
    label: '小说名',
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
    component: 'ApiSelect',
    componentProps: () => {
      return {
        afterFetch: (data: { items: { id: number; name: string }[] }) => {
          return data.items?.map((item: { id: number; name: string }) => ({
            label: item.name,
            value: item.id,
          }));
        },
        allowClear: true,
        api: getStorySourceListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          source_id.value = '';
        }, 500),
        onSearch: useDebounceFn((value: string) => {
          source_id.value = value;
        }, 500),
        params: {
          name: source_id.value,
        },
        showSearch: true,
      };
    },
    fieldName: 'source_id',
    label: '来源',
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
        { label: '已填写', value: 1 },
        { label: '未填写', value: 0 },
      ],
    },
    fieldName: 'is_fee_fill',
    label: '稿费',
  },
  {
    component: 'RangePicker',
    componentProps: {
      format: 'YYYY-MM-DD HH:mm:ss',
      placeholder: ['开始日期', '结束日期'],
      showTime: true,
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
    },
    fieldName: 'published_at',
    label: '发布日期',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 2 },
      ],
    },
    fieldName: 'is_bind',
    label: '关联剧集',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '短篇', value: 1 },
        { label: '中篇', value: 2 },
      ],
    },
    fieldName: 'story_type',
    label: '小说类型',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '待签约', value: 1 },
        { label: '未签约', value: 2 },
        { label: '已签约', value: 3 },
        { label: '签约驳回', value: 4 },
      ],
    },
    fieldName: 'is_contract',
    label: '签约状态',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '连载中', value: 1 },
        { label: '已完结', value: 2 },
      ],
    },
    fieldName: 'serial_status',
    label: '连载状态',
  },
];
