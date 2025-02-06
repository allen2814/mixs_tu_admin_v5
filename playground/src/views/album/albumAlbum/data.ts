import type { AlbumInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const renderTag = (
  value: number,
  textMap: { [key: string]: string },
  colorMap: { [key: string]: string },
) => {
  const valueStr = String(value) as keyof typeof textMap;
  return h(Tag, { color: colorMap[valueStr] }, () => textMap[valueStr]);
};

export const columns = (platformType: string, init: () => void) =>
  [
    {
      cellRender: { name: 'CellInfo' },
      field: 'info',
      title: '剧集详情',
      width: '30%',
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
      width: '10%',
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
      width: '10%',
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
      width: '10%',
    },
    {
      field: 'tags',
      slots: { default: 'tags' },
      title: '标签',
      width: '10%',
    },
    {
      cellRender: {
        checkedChildren: '是',
        checkedValue: 1,
        id: 'album_id',
        name: 'CellStatusSwitch',
        path: '/album/album/spread',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 2,
      },
      field: 'spread_status',
      title: '是否推广',
      width: '10%',
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: '10%',
    },
  ] as VxeGridProps['columns'];
