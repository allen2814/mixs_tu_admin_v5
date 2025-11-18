import { createDateRangePickerProps, getDateRange } from '#/utils';

export const filterSchema = [
  {
    component: 'RangePicker',
    componentProps: {
      ...createDateRangePickerProps({
        defaultRange: 'last180Days',
        maxDays: 180,
        placeholder: ['开始时间', '结束时间'],
        showTime: true,
      }),
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
    },
    defaultValue: getDateRange('last180Days')?.map((date) =>
      date.format('YYYY-MM-DD HH:mm:ss'),
    ),
    fieldName: 'display_time',
    label: '展示时间区间',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
      placeholder: '请输入活动标题',
    },
    fieldName: 'title',
    label: '活动标题',
  },
  {
    component: 'InputNumber',
    componentProps: {
      allowClear: true,
      max: 10,
      min: 1,
      placeholder: '请输入折扣',
    },
    fieldName: 'discount',
    label: '秒杀折扣',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        {
          label: '未生效-无商品',
          value: '未生效-无商品',
        },
        {
          label: '展示中',
          value: '展示中',
        },
        {
          label: '售卖中',
          value: '售卖中',
        },
        {
          label: '已过期',
          value: '已过期',
        },
      ],
      placeholder: '请选择状态',
    },
    fieldName: 'status',
    label: '状态',
  },
];
