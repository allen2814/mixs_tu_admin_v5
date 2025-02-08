import type { AlbumInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

import { renderTag } from '#/views/common/tag';

export const columns = (platformType: string, init: () => void) =>
  [
    {
      cellRender: { name: 'CellAlbumInfo' },
      field: 'info',
      title: '剧集详情',
      width: '25%',
    },
    {
      field: 'cv_info',
      slots: { default: 'cv_info' },
      title: '主役',
      width: '10%',
    },
    {
      field: 'statusTag',
      slots: {
        default: ({ row: { status } }: { row: AlbumInfo }) => {
          const textMap = {
            0: '已完结',
            1: '连载中',
          };
          const colorMap = {
            0: '#747474',
            1: '#00a497',
          };
          return renderTag(status, textMap, colorMap);
        },
      },
      title: '剧集状态',
      width: '8%',
    },
    {
      field: 'origin',
      slots: {
        default: ({ row: { info } }: { row: AlbumInfo }) => {
          const textMap = {
            0: '原创',
            1: '转载',
          };
          const colorMap = {
            0: '#322576',
            1: '#73d2da',
          };
          return renderTag(info?.origin, textMap, colorMap);
        },
      },
      title: '创作类型',
      width: '8%',
    },
    {
      field: 'tags',
      slots: { default: 'tags' },
      title: '标签',
      width: '10%',
    },
    {
      field: 'preview',
      slots: {
        default: ({ row: { review } }: { row: AlbumInfo }) => {
          const textMap = {
            1: '审核通过',
            2: '审核未通过',
            3: '审核中',
          };
          const colorMap = {
            1: 'success',
            2: 'error',
            3: 'processing',
          };
          return renderTag(review, textMap, colorMap);
        },
      },
      title: '审核状态',
      width: '8%',
    },
    {
      cellRender: {
        checkedChildren: '上架',
        checkedValue: '1',
        id: 'album_id',
        isString: true,
        name: 'CellStatusSwitch',
        path: '/album/album/change/status',
        reload: init,
        unCheckedChildren: '下架',
        unCheckedValue: '0',
      },
      field: 'status',
      title: '是否上架',
      width: '8%',
    },
    {
      cellRender: {
        checkedChildren: '是',
        checkedValue: 1,
        fieldValue: 'spread_status',
        id: 'album_id',
        name: 'CellStatusSwitch',
        path: '/album/album/spread',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 2,
      },
      field: 'spread_status',
      title: '是否推广',
      width: '8%',
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: '15%',
    },
  ] as VxeGridProps['columns'];

export const audioColumns: VxeGridProps['columns'] = [
  {
    field: 'category',
    formatter: ({ row }) => row.full_name,
    title: '名称',
    width: '10%',
  },
  { field: 'cover', slots: { default: 'cover' }, title: '封面', width: '6%' },
  { field: 'url', slots: { default: 'audio' }, title: '音频', width: '25%' },
  // {
  //   field: 'price',
  //   formatter: ({ row }) => row.duration,
  //   title: '时长',
  //   width: '10%',
  // },
  {
    field: 'releaseDate',
    slots: {
      default: ({ row }) => {
        const bool = row.sound_type === 1;
        const title = bool ? '音频' : '视频';
        const color = bool ? '#c3d825' : '#00a497';
        return h(Tag, { color }, () => title);
      },
    },
    title: '类型',
    width: '8%',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }: { row: RecordType }) => {
        const textMap = {
          0: '待发布',
          1: '已发布',
          2: '定时发布',
        };
        const colorMap = {
          0: '#ff4d4f',
          1: '#88cb7f',
          2: '#ffc53d',
        };
        return renderTag(status, textMap, colorMap);
      },
    },
    title: '状态',
    width: '10%',
  },
  {
    field: 'is_free',
    slots: {
      default: ({ row: { is_free } }: { row: RecordType }) => {
        const textMap = {
          0: '免费',
          1: '收费',
        };
        const colorMap = {
          0: '#46a6ff',
          1: '#e7d794',
        };
        return renderTag(is_free, textMap, colorMap);
      },
    },
    title: '收费',
    width: '5%',
  },
  {
    field: 'created_at',
    slots: {
      default: ({ row: { review } }: { row: RecordType }) => {
        const textMap = {
          1: '审核通过',
          2: '审核未通过',
          3: '审核中',
        };
        const colorMap = {
          1: 'success',
          2: 'error',
          3: 'processing',
        };
        return renderTag(review, textMap, colorMap);
      },
    },
    title: '审核状态',
    width: '10%',
  },
  {
    field: 'created_at',
    title: '创建时间',
    width: '12%',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: '14%',
  },
];
