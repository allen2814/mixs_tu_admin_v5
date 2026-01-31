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
    fieldName: 'date',
    label: '活动时间区间',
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
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '未生效-无剧集', value: 0 },
        { label: '未开始', value: 1 },
        { label: '活动中', value: 2 },
        { label: '已结束', value: 3 },
      ],
      placeholder: '请选择状态',
    },
    fieldName: 'status',
    label: '状态',
  },
];
