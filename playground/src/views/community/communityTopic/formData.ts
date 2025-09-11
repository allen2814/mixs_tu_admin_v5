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
    component: 'Input',
    fieldName: 'title',
    label: '标题',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '已发布', value: 1 },
        { label: '未发布', value: 0 },
      ],
    },
    fieldName: 'status',
    label: '发布状态',
  },
  {
    component: 'InputNumber',
    fieldName: 'good_num',
    label: '获赞量',
  },
  {
    component: 'InputNumber',
    fieldName: 'comment_num',
    label: '评论量',
  },
];
