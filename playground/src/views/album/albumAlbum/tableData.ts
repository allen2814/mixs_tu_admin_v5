import type { AlbumInfo, AlbumSound, AlbumSpreadSoundInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Avatar, Button, message, Tag } from 'ant-design-vue';

import { postSpreadSoundApi, postSpreadSoundCancelApi } from '#/api';
import { getAlbumTypeLabel } from '#/utils';
import { spreadOptions } from '#/views/common/const';
import { renderTag } from '#/views/common/tag';

export const columns = (init: () => void) =>
  [
    {
      cellRender: { name: 'CellAlbumInfo' },
      field: 'info',
      title: '剧集详情',
      width: '25%',
    },
    {
      field: 'type',
      formatter: ({ cellValue }) => getAlbumTypeLabel(cellValue),
      title: '作品类型',
      width: '5%',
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
        default: ({ row: { info } }: { row: AlbumInfo }) => {
          const origin = info.status === 1;
          const title = origin ? '已完结' : '连载中';
          const color = origin ? '#c3d825' : '#00a497';
          return h(Tag, { color }, () => title);
        },
      },
      title: '剧集状态',
      width: '5%',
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
            1: '通过',
            2: '未通过',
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
      field: 'price',
      slots: {
        default: ({ row }: { row: AlbumInfo }) => {
          if (!row.buyout_info) return '暂未设置';
          return h(
            'div',
            { class: 'text-center' },
            [
              {
                label: '普通',
                unit: '金萝卜',
                value: 'price',
              },
              {
                label: 'vip',
                unit: '金萝卜',
                value: 'vip_price',
              },
              {
                label: 'svip',
                unit: '金萝卜',
                value: 'svip_price',
              },
              {
                label: '年限',
                unit: '年',
                value: 'years',
              },
            ].map((item: { label: string; unit?: string; value: string }) => {
              const label = item.label;
              const value = row.buyout_info[item.value] ?? '';
              const unit = item.unit ?? '';
              return h('div', {}, [
                h('span', { class: 'text-gray-400' }, `${label}: `),
                h(
                  'span',
                  { class: 'whitespace-pre-wrap' },
                  `${value || '无限'} ${unit}`,
                ),
              ]);
            }),
          );
        },
      },
      title: '买断价',
      width: '8%',
    },
    {
      cellRender: {
        authCode: ['album:album:change_status'],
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
        authCode: ['album:album:review', 'album:album:spread'],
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
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ] as VxeGridProps['columns'];

export const soundColumns: VxeGridProps['columns'] = [
  {
    cellRender: { name: 'CellAlbumSoundInfo' },
    field: 'soundInfo',
    title: '音频',
    width: '25%',
  },
  { field: 'url', slots: { default: 'audio' }, title: '音频', width: '18%' },
  {
    field: 'preview',
    slots: { default: 'preview' },
    title: '字幕文件',
    width: '6%',
  },
  {
    field: 'price',
    formatter: ({ row }) => row.duration,
    title: '时长',
    width: '6%',
  },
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
    width: '5%',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }: { row: AlbumSound }) => {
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
    width: '6%',
  },
  {
    field: 'created_at',
    slots: {
      default: ({ row: { review } }: { row: AlbumSound }) => {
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
    width: '6%',
  },
  {
    field: 'sort_order',
    slots: { default: 'edit_num' },
    title: '排序',
    width: '10%',
  },
  {
    field: 'spread_status',
    slots: {
      default: ({ row }: { row: AlbumSound }) => {
        return h(
          Button,
          {
            disabled: !row.is_free,
            onClick: async () => {
              try {
                await (row.spread_status === 1
                  ? postSpreadSoundCancelApi({
                      sound_id: row.album_sound_id,
                    })
                  : postSpreadSoundApi({
                      sound_ids: [row.album_sound_id],
                    }));
                row.spread_status = row.spread_status === 1 ? 0 : 1;
                message.success(
                  row.spread_status === 0 ? '撤销成功' : '同步成功',
                );
              } catch {
                message.error(
                  row.spread_status === 0 ? '撤销失败' : '同步失败',
                );
              }
            },
            type: row.spread_status === 0 ? 'primary' : 'default',
          },
          () => (row.spread_status === 1 ? '撤销' : '同步'),
        );
      },
    },
    title: '素材同步',
    width: '8%',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: '10%',
  },
] as VxeGridProps['columns'];

export const roleColumns: VxeGridProps['columns'] = [
  {
    field: 'role.name',
    title: '角色名称',
  },
  {
    field: 'role.avatar',
    slots: {
      default: ({ row: { role } }: { row: AlbumInfo }) => {
        if (!role) return '';
        const { avatar } = role;
        return h(Avatar, { src: avatar });
      },
    },
    title: '角色头像',
  },
  {
    field: 'role.is_feeding',
    slots: {
      default: ({ row: { role } }: { row: AlbumInfo }) => {
        if (!role) return '';
        const { is_feeding } = role;
        const textMap = {
          0: '否',
          1: '是',
        };
        const colorMap = {
          0: 'error',
          1: 'success',
        };
        return renderTag(is_feeding, textMap, colorMap);
      },
    },
    title: '允许投喂',
  },
  {
    field: 'sort_order',
    title: '排序',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: '20%',
  },
];

export const spreadColumns: VxeGridProps['columns'] = [
  {
    field: 'title',
    title: '素材名称',
  },
  {
    field: 'type',
    formatter: ({ row }: { row: AlbumSpreadSoundInfo }) => {
      const type = row.type;
      const option = spreadOptions.find((item) => item.value === type);
      return option?.label ?? '未知类型'; // 提供默认值，避免 undefined
    },
    title: '类型',
  },
  { field: 'url', slots: { default: 'audio' }, title: '素材' },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
