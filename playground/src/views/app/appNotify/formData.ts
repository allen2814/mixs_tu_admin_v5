import { createDateRangePickerProps, getDateRange } from '#/utils';

export const filterSchema = [
  {
    component: 'RangePicker',
    componentProps: {
      ...createDateRangePickerProps({
        defaultRange: 'last30Days',
        maxDays: 90,
        placeholder: ['开始日期', '结束日期'],
        showTime: true,
      }),
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
    },
    defaultValue: getDateRange('last30Days')?.map((date) =>
      date.format('YYYY-MM-DD HH:mm:ss'),
    ),
    fieldName: 'date',
    label: '日期',
  },
  {
    component: 'Select',
    fieldName: 'send_channel',
    label: '类型',
    options: [
      { label: 'push', value: 1 },
      { label: '站内信', value: 2 },
    ],
  },
  {
    component: 'Input',
    fieldName: 'title',
    label: '标题',
  },
  {
    component: 'Input',
    fieldName: 'content',
    label: '内容',
  },
];
