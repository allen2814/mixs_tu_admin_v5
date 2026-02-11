import type {
  TrainingCourseBatchInfo,
  TrainingCourseChapterInfo,
  TrainingCourseInfo,
} from './typings';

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
    // {
    //   field: 'description',
    //   slots: {
    //     default: ({
    //       row: { description, id },
    //     }: {
    //       row: TrainingCourseInfo;
    //     }) => {
    //       return h(
    //         EllipsisText,
    //         { key: `description-${id}`, line: 3 },
    //         description,
    //       );
    //     },
    //   },
    //   title: '详情',
    //   width: 230,
    // },
    {
      field: 'sale_type',
      formatter: ({ row }: { row: TrainingCourseInfo }) => {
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
      formatter: ({ row }: { row: TrainingCourseInfo }) => {
        return row.hidden_status === 1 ? '显示' : '隐藏';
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
      title: '开课时间',
      width: 150,
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: 340,
    },
  ] as VxeGridProps['columns'];

export const drawerColumns = [
  {
    field: 'title',
    title: '标题',
    width: 200,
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
    field: 'type',
    slots: {
      default: ({ row: { type } }: { row: TrainingCourseChapterInfo }) => {
        const textMap = {
          1: '视频',
          2: '音频',
          3: '文档',
          4: '图文',
        };
        const colorMap = {
          1: 'success',
          2: 'warning',
          3: 'info',
          4: '',
        };
        return renderTag(type, textMap, colorMap);
      },
    },
    title: '章节类型',
    width: 100,
  },
  {
    field: 'type_info.video_url',
    slots: {
      default: ({ row: { type_info } }: { row: TrainingCourseChapterInfo }) => {
        return h('video', {
          controls: true,
          height: '100%',
          src: type_info?.video_url,
          width: '100%',
        });
      },
    },
    title: '视频',
    width: 200,
  },
  {
    field: 'description',
    title: '详情',
    width: 200,
  },
  {
    field: 'is_recorded_broadcast',
    formatter: ({ row }: { row: TrainingCourseChapterInfo }) => {
      return row.is_recorded_broadcast === 1 ? '是' : '否';
    },
    title: '是否录播',
    width: 100,
  },
  {
    field: 'is_free',
    formatter: ({ row }: { row: TrainingCourseChapterInfo }) => {
      return row.is_free === 1 ? '是' : '否';
    },
    title: '是否免费',
    width: 100,
  },
  {
    field: 'sort',
    title: '排序',
    width: 100,
  },
  {
    field: 'hidden_status',
    slots: {
      default: ({
        row: { hidden_status },
      }: {
        row: TrainingCourseChapterInfo;
      }) => {
        const textMap = {
          1: '显示',
          2: '隐藏',
        };
        const colorMap = {
          1: 'success',
          2: 'error',
        };
        return renderTag(hidden_status, textMap, colorMap);
      },
    },
    title: '显隐状态',
    width: 150,
  },
  {
    field: 'type_info.duration',
    formatter: ({ row }: { row: TrainingCourseChapterInfo }) => {
      return `${row.type_info?.duration}秒`;
    },
    title: '时长',
    width: 120,
  },
  {
    field: 'type_info.is_transcode',
    slots: {
      default: ({ row: { type_info } }: { row: TrainingCourseChapterInfo }) => {
        const isTranscode = type_info?.vod_video_url ? 1 : 2;
        const textMap = {
          1: '已转码',
          2: '未转码',
        };
        const colorMap = {
          1: 'success',
          2: 'error',
        };
        return renderTag(isTranscode, textMap, colorMap);
      },
    },
    title: '转码状态',
    width: 100,
  },
  {
    field: 'type_info.is_drag',
    formatter: ({ row }: { row: TrainingCourseChapterInfo }) => {
      return row.type_info?.is_drag === 1 ? '是' : '否';
    },
    title: '可拖拽',
    width: 100,
  },
  {
    field: 'type_info.is_record',
    formatter: ({ row }: { row: TrainingCourseChapterInfo }) => {
      return row.type_info?.is_record === 1 ? '是' : '否';
    },
    title: '防录屏',
    width: 100,
  },
  {
    field: 'type_info.is_multiple',
    formatter: ({ row }: { row: TrainingCourseChapterInfo }) => {
      return row.type_info?.is_multiple === 1 ? '是' : '否';
    },
    title: '是否可倍速',
    width: 100,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 200,
  },
] as VxeGridProps['columns'];

export const batchColumns = [
  { slots: { content: 'expand_content' }, type: 'expand', width: 80 },
  {
    field: 'title',
    title: '标题',
    width: 300,
  },
  {
    field: 'cycle',
    title: '周期',
    width: 150,
  },
  {
    field: 'publish_time',
    title: '上架时间',
    width: 200,
  },
  {
    field: 'created_at',
    title: '创建时间',
    width: 200,
  },
  {
    field: 'remark',
    slots: {
      default: ({ row: { id, remark } }: { row: TrainingCourseBatchInfo }) => {
        return h(EllipsisText, { key: `remark-${id}`, line: 3 }, remark);
      },
    },
    title: '备注',
    width: 300,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 150,
  },
] as VxeGridProps['columns'];

export const batchChapterColumns = [
  {
    dataIndex: 'course_id',
    key: 'course_id',
    title: '课程ID',
    width: 100,
  },
  {
    dataIndex: 'source_name',
    key: 'source_name',
    title: '课程名称',
    width: 200,
  },
  {
    dataIndex: 'chapter_id',
    key: 'chapter_id',
    title: '章节ID',
    width: 100,
  },
  {
    dataIndex: 'chapter_name',
    key: 'chapter_name',
    title: '章节名称',
    width: 200,
  },
  {
    dataIndex: 'remark',
    key: 'remark',
    title: '详情',
    width: 300,
  },
  {
    dataIndex: 'created_at',
    key: 'created_at',
    title: '创建时间',
    width: 200,
  },
  {
    dataIndex: 'publish_time',
    key: 'publish_time',
    title: '上架时间',
    width: 200,
  },
  {
    dataIndex: 'duration',
    key: 'duration',
    title: '时长',
    width: 120,
  },
];
