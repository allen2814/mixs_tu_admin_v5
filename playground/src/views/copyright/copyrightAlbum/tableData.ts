import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import dayjs from 'dayjs';

export const columns = [
  {
    cellRender: {
      name: 'CellBasicAlbumInfo',
    },
    field: 'info',
    title: '剧集名称',
  },
  {
    field: 'type_id',
    title: '剧集ID',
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
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
