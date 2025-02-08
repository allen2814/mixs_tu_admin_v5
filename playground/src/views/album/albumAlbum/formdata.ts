import type { BaseSelectMap } from '#/views/common/typings';

import { getAlbumSortListApi } from '#/api';

export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '请输入剧集名',
    },
    fieldName: 'keyword',
    label: '剧集名',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        {
          label: '付费',
          value: 1,
        },
        {
          label: '免费',
          value: 0,
        },
      ],
      placeholder: '请选择',
    },
    fieldName: 'is_vip',
    label: '是否付费',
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
    fieldName: 'album_sort_id',
    label: '剧集分类',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        {
          label: '上架',
          value: 1,
        },
        {
          label: '下架',
          value: 0,
        },
      ],
      placeholder: '请选择',
    },
    fieldName: 'status',
    label: '上架状态',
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
    fieldName: 'series_type',
    label: '系列类型',
  },
];

export const createAlbumSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'name',
    label: '剧集名',
    rules: 'required',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'info.alias',
    label: '别名',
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
