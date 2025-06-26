import type { UserUserInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderTag } from '#/views/common/tag';

export const columns = (init: () => void) =>
  [
    {
      cellRender: {
        name: 'CellUserInfo',
      },
      field: 'user',
      title: '用户',
      width: '10%',
    },
    {
      field: 'info.original_nickname',
      title: '原昵称',
      width: '10%',
    },
    {
      field: 'name',
      title: '用户名',
      width: '10%',
    },
    {
      cellRender: {
        name: 'CellIp',
      },
      field: 'ip',
      title: 'ip',
      width: '10%',
    },
    {
      field: 'info.egold',
      formatter: ({ row: { info } }: { row: UserUserInfo }) => {
        if (!info) return '';
        return Math.floor(Number(info.egold || 0));
      },
      title: '胡萝卜',
      width: '10%',
    },
    {
      field: 'info.golden_turnip',
      formatter: ({ row: { info } }: { row: UserUserInfo }) => {
        if (!info) return '';
        return Math.floor(Number(info.golden_turnip || 0));
      },
      title: '金萝卜',
      width: '10%',
    },
    {
      field: 'story_vip',
      title: '小说vip天数',
      width: '10%',
    },
    {
      field: 'vip_days',
      title: 'Vip天数',
      width: '10%',
    },
    {
      field: 'vip_days',
      title: 'ip天数',
      width: '10%',
    },
    {
      field: 'svip_days',
      title: 'Svip天数',
      width: '10%',
    },
    {
      field: 'status',
      slots: {
        default: ({ row: { status } }: { row: UserUserInfo }) => {
          const textMap = {
            '-2': '注销',
            '-1': '封禁',
            '0': '待审核',
            '1': '正常',
          };

          const colorMap = {
            '-2': '#e60033',
            '-1': '#e6b422',
            '0': '#bc64a4',
            '1': '#38b48b',
          };
          return renderTag(status, textMap, colorMap);
        },
      },
      title: '状态',
      width: '10%',
    },
    {
      field: 'created_at',
      title: '创建时间',
      width: '10%',
    },
    {
      cellRender: {
        checkedChildren: '是',
        checkedValue: 1,
        fieldValue: 'is_recover',
        id: 'album_id',
        name: 'CellStatusSwitch',
        path: '/user/user/recover',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 2,
      },
      field: 'is_recover',
      title: '恢复昵称',
      width: '10%',
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: '10%',
    },
  ] as VxeGridProps['columns'];
