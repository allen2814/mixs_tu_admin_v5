import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import dayjs from 'dayjs';

export const columns = (init: () => void) =>
  [
    {
      cellRender: {
        name: 'CellVipAlbumInfo',
      },
      field: 'info',
      title: '剧集详情',
      width: '30%',
    },
    {
      field: 'sign_type',
      title: '签约方式',
    },
    {
      field: 'copyright_source',
      title: '来源',
    },
    {
      field: 'days',
      title: '剩余时间(天)',
    },
    {
      field: 'start_date',
      slots: {
        default: ({ row }) => {
          const { end_time, start_time } = row;
          if (!start_time || !end_time) return h('div', {}, '');
          const start = dayjs(start_time).format('YYYY-MM-DD');
          const end = dayjs(end_time).format('YYYY-MM-DD');
          return h('div', {}, `${start} ~ ${end}`);
        },
      },
      title: '起止时间',
      width: '15%',
    },
    {
      cellRender: {
        authCode: ['copyright:album:update'],
        checkedChildren: '是',
        checkedValue: 1,
        id: 'type_id',
        name: 'CellStatusSwitch',
        path: '/copyright/album/status',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 2,
      },
      field: 'status',
      title: '是否可上架',
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: '20%',
    },
  ] as VxeGridProps['columns'];
