import type { AlbumTeamInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Avatar } from 'ant-design-vue';

export const columns = [
  {
    field: 'nickname',
    title: '制作组',
  },
  {
    field: 'user',
    slots: {
      default: ({ row: { user } }: { row: AlbumTeamInfo }) => {
        return h('span', {}, [
          h('div', user?.nickname),
          h('div', user?.user_id),
        ]);
      },
    },
    title: '用户',
  },
  {
    field: 'avatar',
    slots: {
      default: ({ row: { avatar } }: { row: AlbumTeamInfo }) => {
        return h(Avatar, {
          size: 'large',
          src:
            avatar ??
            'http://backend.xiread.cn/uploadfile/20240519/650691531979632640.png',
        });
      },
    },
    title: '头像',
  },
  {
    field: 'intro',
    title: '简介',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
