import { dateRanges } from '#/utils';

export const filterSchema = [
  {
    component: 'RangePicker',
    componentProps: {
      dateRanges,
      showTime: true,
    },
    fieldName: 'date',
    label: '日期',
  },
];
