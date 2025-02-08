import type { AlbumBarrageInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge } from 'ant-design-vue';

export const columns = [
  {
    cellRender: {
      name: 'CellBasicAlbumInfo',
    },
    field: 'name',
    title: '剧集',
  },
  {
    field: 'sound_name',
    title: '章节',
  },
  {
    cellRender: {
      name: 'CellUserInfo',
    },
    field: 'user',
    title: '用户',
  },
  {
    field: 'content',
    title: '内容',
  },
  {
    cellRender: {
      name: 'CellPosition',
    },
    field: 'position',
    title: '弹幕位置/秒',
  },
  {
    field: 'is_fake',
    slots: {
      default: ({ row: { is_fake } }: { row: AlbumBarrageInfo }) => {
        const color = is_fake === 1 ? 'red' : 'green';
        const texts = is_fake === 1 ? '虚拟' : '真实';
        return h(Badge, { color, text: texts });
      },
    },
    title: '来源',
    width: 100,
  },
  {
    field: 'created_at',
    title: '时间',
  },
  {
    cellRender: {
      checkedChildren: '是',
      checkedValue: 1,
      id: 'id',
      name: 'CellStatusSwitch',
      path: '/album/barrage/change/status',
      // reload: init,
      unCheckedChildren: '否',
      unCheckedValue: 0,
    },
    field: 'status',
    title: '是否展示',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
    width: 100,
  },
] as VxeGridProps['columns'];
