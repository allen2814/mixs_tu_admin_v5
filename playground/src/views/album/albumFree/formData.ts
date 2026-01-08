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
    label: '限免时间区间',
  },
];
