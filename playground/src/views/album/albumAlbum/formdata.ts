import type { Dayjs } from 'dayjs';

import type { FormSchema } from '../../../../../packages/@core/ui-kit/form-ui/src/types';
import type { AlbumFormData } from './typings';

import type { ComponentType } from '#/adapter/component';
import type { BaseSelectMap } from '#/views/common/typings';

import { markRaw } from 'vue';

import dayjs from 'dayjs';

import { z } from '#/adapter/form';
import { getAlbumSortListApi } from '#/api';
import TagsFields from '#/views/common/tag/modules/tagsFields.vue';
import UploadImage from '#/views/common/upload/uploadImage.vue';

import CronTwoFields from './modules/cronTwoFields.vue';
import SeriesTwoFields from './modules/seriesTwoFields.vue';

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

const defaultCronRule = [undefined, undefined];
const defaultSeriesRule = [undefined, '第一季'];

export const createAlbumSchema = (showUpdate?: boolean) =>
  [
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
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'cover',
        height: 1440,
        path: 'manage/album/cover',
        size: 5,
        width: 1440,
      },
      disabledOnChangeListener: false,
      fieldName: 'cover',
      formItemClass: 'col-span-1',
      label: '封面',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'alias',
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
      fieldName: 'status',
      label: '剧集状态',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '全一季', value: 1 },
          { label: '全一期', value: 2 },
          { label: '多季', value: 3 },
        ],
      },
      defaultValue: 1,
      fieldName: 'series_type',
      label: '系列类型',
      rules: 'required',
    },
    {
      component: markRaw(SeriesTwoFields),
      defaultValue: defaultSeriesRule,
      dependencies: {
        show: (e: AlbumFormData) => {
          return e.series_type === 3;
        },
        triggerFields: ['series_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'series',
      formItemClass: 'col-span-1',
      label: '关联剧集',
      rules: z
        .tuple([
          z.number({ required_error: '请选择剧集' }),
          z.string({ required_error: '输入季' }).min(1, '输入季'),
        ])
        .refine((v) => v[0] !== undefined, {
          message: '请选择剧集',
        })
        .refine((v) => v[1] !== undefined && v[1] !== '', {
          message: '输入季',
        }),
    },
    {
      component: markRaw(CronTwoFields),
      defaultValue: defaultCronRule,
      dependencies: {
        show: (e: AlbumFormData) => {
          return e.status === 2 && e.series_type !== 2;
        },
        triggerFields: ['status', 'series_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'cron_rule',
      formItemClass: 'col-span-1',
      label: '更新时间',
      rules: z
        .array(z.string().optional())
        .length(2, '请选择周期和时间')
        .refine((v) => !!v[0], {
          message: '请选择周期',
        })
        .refine((v) => !!v[1] && v[1] !== '', {
          message: '　　　　　　　　　　　　　选择时间',
        }),
    },
    {
      component: 'DatePicker',
      componentProps: () => {
        const currentValue = dayjs().add(1, 'hour').format('HH:mm');
        return {
          class: 'w-[180px]',
          disabledDate: (current: Dayjs | null) => {
            if (!current) return false;
            return current.isBefore(dayjs());
          },
          showNow: false,
          showTime: {
            defaultValue: dayjs(currentValue, 'HH:mm'),
            format: 'HH:mm',
          },
          valueFormat: 'YYYY-MM-DD HH:mm',
        };
      },
      defaultValue: undefined,
      dependencies: {
        show: (e: AlbumFormData) => {
          if (e.status === 2 && e.series_type === 2) {
            return true;
          }
        },
        triggerFields: ['status', 'series_type'],
      },
      fieldName: 'cron_date',
      help: '不可选择当下之前时间',
      label: '更新日期',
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
      fieldName: 'origin',
      label: '创作类型',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 0,
      fieldName: 'is_vip',
      label: 'VIP专享',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_new',
      label: '是否新品',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_exclusive',
      label: '是否独播',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '清水', value: 1 },
          { label: '擦边', value: 2 },
          { label: '严重', value: 3 },
        ],
      },
      defaultValue: 1,
      fieldName: 'sensitivity',
      label: '敏感度',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_commercial',
      label: '是否商用',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        class: 'w-[180px]',
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'publish_at',
      ifShow: showUpdate,
      label: '发布时间',
    },
    {
      component: markRaw(TagsFields),
      disabledOnChangeListener: false,
      fieldName: 'tags',
      formItemClass: 'col-span-1',
      label: '标签',
    },
    {
      component: 'ApiSelect',
      componentProps: {
        afterFetch: (data: BaseSelectMap[] | undefined) => {
          if (!Array.isArray(data)) {
            return [];
          }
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
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'author',
      label: '原著作者',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 7, minRows: 4 },
        showCount: true,
      },
      fieldName: 'intro',
      label: '简介',
    },
  ] as FormSchema<ComponentType>[] | undefined;
