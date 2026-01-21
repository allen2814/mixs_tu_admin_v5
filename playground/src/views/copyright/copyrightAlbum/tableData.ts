import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import dayjs from 'dayjs';

import { getAlbumTypeLabel } from '#/utils';

export const columns = (init: () => void) =>
  [
    {
      cellRender: {
        name: 'CellVipAlbumInfo',
      },
      field: 'info',
      fixed: 'left',
      title: '剧集详情',
      width: '20%',
    },
    {
      field: 'album_type',
      formatter: ({ cellValue }) => getAlbumTypeLabel(cellValue),
      title: '作品类型',
      width: '8%',
    },
    {
      field: 'sign_type',
      title: '签约方式',
      width: '10%',
    },
    {
      cellRender: {
        name: 'CellInfoItems',
        items: [
          {
            label: '手机号',
            value: 'mobile',
          },
          {
            label: '邮箱',
            value: 'creator.email',
          },
          {
            label: '联系方式',
            utilsFormat: (value: string) => {
              if (!value) return '';
              return value === '1' ? 'QQ' : '微信';
            },
            value: 'creator.type',
          },
          {
            label: '账号',
            value: 'creator.type_info',
          },
        ],
      },
      field: 'creator_info',
      title: '创作者信息',
      width: '15%',
    },
    {
      field: 'copyright_source',
      title: '来源',
      width: '10%',
    },
    {
      field: 'days',
      title: '剩余时间(天)',
      width: '8%',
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
      width: '10%',
    },
    {
      cellRender: {
        authCode: ['copyright:album:update'],
        checkedChildren: '是',
        checkedValue: 1,
        helpText:
          '注意：下架后运营方的上架状态也将被修改为下架，app端将无法展示！如果重新可上架之后，需通知运营同步状态！',
        id: 'type_id',
        isShowHelp: true,
        name: 'CellStatusSwitch',
        path: '/copyright/album/status',
        reload: init,
        unCheckedChildren: '否',
        unCheckedValue: 2,
      },
      field: 'status',
      title: '是否可上架',
      width: '8%',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: '20%',
    },
  ] as VxeGridProps['columns'];
