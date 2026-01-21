import type { AlbumCvInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = (init: () => void) =>
  [
    {
      field: 'user.name',
      title: '用户',
    },
    {
      field: 'info.nickname',
      title: '昵称',
    },
    {
      cellRender: { name: 'CellAvatar' },
      field: 'avatar',
      title: '头像',
    },
    {
      field: 'sex',
      formatter: ({ row: { info } }: { row: AlbumCvInfo }) => {
        if (!info) return '';
        return info?.sex === 1 ? '男' : '女';
      },
      title: '性别',
    },
    {
      field: 'org.name',
      title: '组织',
    },
    {
      field: 'created_at',
      title: '创建时间',
    },
    {
      cellRender: {
        authCode: ['album:cv:update'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'cv_id',
        name: 'CellStatusSwitch',
        path: '/featured/cv/updateCv',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      field: 'status',
      title: '是否推荐',
      width: 100,
    },
    {
      field: 'sort_order',
      slots: { default: 'edit_num' },
      title: '排序',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ] as VxeGridProps['columns'];
