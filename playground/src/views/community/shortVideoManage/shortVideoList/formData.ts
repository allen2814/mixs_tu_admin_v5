import { createDateRangePickerProps, getDateRange } from '#/utils';

export const filterSchema = [
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'title',
    label: '标题',
  },
  {
    component: 'Input',
    componentProps: {
      allowClear: true,
    },
    fieldName: 'user_id',
    label: '用户ID',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '待审核', value: 0 },
        { label: '审核未通过', value: -1 },
        { label: '审核通过', value: 1 },
      ],
    },
    fieldName: 'status',
    label: '审核状态',
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    fieldName: 'is_hot',
    label: '是否热门',
  },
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
];
