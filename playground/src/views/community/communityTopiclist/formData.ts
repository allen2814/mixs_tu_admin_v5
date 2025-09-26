import { createDateRangePickerProps, getDateRange } from '#/utils';

export const filterSchema = [
  {
    component: 'RangePicker',
    componentProps: {
      ...createDateRangePickerProps({
        defaultRange: 'last7Days',
        maxDays: 90,
        placeholder: ['开始日期', '结束日期'],
        showTime: true,
      }),
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
    },
    defaultValue: getDateRange('last7Days')?.map((date) =>
      date.format('YYYY-MM-DD HH:mm:ss'),
    ),
    fieldName: 'create_at',
    label: '创建时间',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'is_top',
    label: '是否置顶',
  },
  {
    component: 'RangePicker',
    componentProps: {
      format: 'YYYY-MM-DD HH:mm:ss',
      showTime: true,
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
    },
    fieldName: 'latest_post_at',
    label: '最新发帖时间',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '用户', value: 1 },
        { label: '后台', value: 2 },
      ],
    },
    fieldName: 'create_source',
    label: '创建来源',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'name',
    label: '话题',
  },
];
