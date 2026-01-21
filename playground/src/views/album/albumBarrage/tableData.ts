import type { VxeGridProps } from '#/adapter/vxe-table';

export const columns = (init: () => void) =>
  [
    {
      cellRender: {
        name: 'CellBasicAlbumInfo',
      },
      field: 'name',
      title: '剧集',
      width: 200,
    },
    {
      field: 'sound_name',
      title: '章节',
      width: 300,
    },
    {
      cellRender: {
        name: 'CellUserInfo',
      },
      field: 'user',
      title: '用户',
      width: 200,
    },
    {
      field: 'content',
      title: '内容',
      width: 300,
    },
    {
      field: 'original_content',
      title: '原始内容',
      width: 300,
    },
    {
      cellRender: {
        name: 'CellPosition',
      },
      field: 'position',
      title: '弹幕位置/秒',
      width: 100,
    },
    {
      cellRender: {
        failText: '虚拟',
        name: 'CellBadge',
        propsValue: 2,
        successText: '真实',
      },
      field: 'type_id',
      title: '来源',
      width: 100,
    },
    {
      field: 'created_at',
      title: '时间',
      width: 200,
    },
    {
      cellRender: {
        authCode: ['album:barrage:status'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'id',
        name: 'CellStatusSwitch',
        path: '/album/barrage/change/status',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      field: 'status',
      title: '是否展示',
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
