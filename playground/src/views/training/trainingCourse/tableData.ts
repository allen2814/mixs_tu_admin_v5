import type { TrainingCourseInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { formatNumber } from '#/views/common/format';
import { renderTag } from '#/views/common/tag';

export const columns = () =>
  [
    {
      field: 'title',
      slots: {
        default: ({ row: { id, title } }: { row: TrainingCourseInfo }) => {
          return h(EllipsisText, { key: `title-${id}`, line: 3 }, title);
        },
      },
      title: '标题',
      width: 230,
    },
    {
      cellRender: {
        name: 'CellImage',
      },
      field: 'cover',
      title: '封面',
      width: 150,
    },
    {
      field: 'remark',
      slots: {
        default: ({ row: { id, remark } }: { row: TrainingCourseInfo }) => {
          return h(EllipsisText, { key: `remark-${id}`, line: 3 }, remark);
        },
      },
      title: '简介',
      width: 230,
    },
    {
      field: 'description',
      slots: {
        default: ({
          row: { description, id },
        }: {
          row: TrainingCourseInfo;
        }) => {
          return h(
            EllipsisText,
            { key: `description-${id}`, line: 3 },
            description,
          );
        },
      },
      title: '详情',
      width: 230,
    },
    {
      field: 'sale_type',
      formatter: (row: TrainingCourseInfo) => {
        return row.sale_type === 1 ? '收费' : '免费';
      },
      title: '销售类型',
      width: 150,
    },
    {
      field: 'sale_price',
      slots: {
        default: ({ row: { sale_price } }: { row: TrainingCourseInfo }) => {
          return formatNumber(sale_price, 100, 2);
        },
      },
      title: '售价',
      width: 150,
    },
    {
      field: 'price',
      slots: {
        default: ({ row: { price } }: { row: TrainingCourseInfo }) => {
          return formatNumber(price, 100, 2);
        },
      },
      title: '原价',
      width: 150,
    },
    {
      field: 'group_id',
      title: '分组ID',
      width: 150,
    },
    {
      field: 'status',
      slots: {
        default: ({ row: { status } }: { row: TrainingCourseInfo }) => {
          const textMap = {
            1: '上架',
            2: '下架',
            3: '定时上架',
          };
          const colorMap = {
            1: 'success',
            2: 'error',
            3: 'processing',
          };
          return renderTag(status, textMap, colorMap);
        },
      },
      title: '状态',
      width: 150,
    },
    {
      field: 'hidden_status',
      formatter: (row: TrainingCourseInfo) => {
        return row.hidden_status === 1 ? '隐藏' : '正常';
      },
      title: '课程显示状态',
      width: 150,
    },
    {
      field: 'chapter_status',
      slots: {
        default: ({ row: { chapter_status } }: { row: TrainingCourseInfo }) => {
          const textMap = {
            1: '全部',
            2: '仅试学',
            3: '隐藏',
          };
          const colorMap = {
            1: 'success',
            2: 'warning',
            3: 'error',
          };
          return renderTag(chapter_status, textMap, colorMap);
        },
      },
      title: '目录显示状态',
      width: 150,
    },
    {
      field: 'class_start_time',
      title: '开始时间',
      width: 150,
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: 150,
    },
  ] as VxeGridProps['columns'];
