import { createDateRangePickerProps, getDefaultDateRange } from '#/utils';

export const filterSchema = [
  {
    component: 'RangePicker',
    componentProps: createDateRangePickerProps(190),
    defaultValue: getDefaultDateRange('last7Days'),
    fieldName: 'date',
    label: '发布日期',
  },
  {
    component: 'Input',
    fieldName: 'social_topic_id',
    label: '笔记ID',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '已审核', value: 1 },
        { label: '未审核', value: 0 },
      ],
    },
    fieldName: 'status',
    label: '审核状态',
  },
  {
    component: 'Input',
    fieldName: 'user_id',
    label: '用户ID',
  },
  {
    component: 'Input',
    fieldName: 'floor_no',
    label: '楼层',
  },
  {
    component: 'Input',
    fieldName: 'original_content',
    label: '评论原文',
  },
];
