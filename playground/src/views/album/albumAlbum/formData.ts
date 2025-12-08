import type { BaseSelectMap } from '#/views/common/typings';

import { getAlbumSortListApi } from '#/api';
import { ALBUM_TYPE_OPTIONS } from '#/utils';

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
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '请输入剧集ID',
    },
    fieldName: 'album_id',
    label: '剧集ID',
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
      allowClear: true,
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
      allowClear: true,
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
      allowClear: true,
      options: ALBUM_TYPE_OPTIONS,
    },
    fieldName: 'type',
    label: '作品类型',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [{ label: '是', value: 1 }],
    },
    fieldName: 'is_play',
    label: '待开播',
  },
];
