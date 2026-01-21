import type { DistributionUsedInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderTag } from '#/views/common/tag';

export const columns = () =>
  [
    {
      cellRender: {
        name: 'CellUserInfo',
      },
      field: 'user',
      title: '用户',
    },
    {
      field: 'alias.alias_name',
      title: '别名',
    },
    {
      field: 'alias.product_name',
      title: '名称',
    },
    {
      field: 'alias.type_name',
      title: '类型',
    },
    {
      field: 'created_at',
      title: '创建时间',
    },
    // {
    //   cellRender: {
    //     authCode: ['distribution:spread:status'],
    //     checkedChildren: '生效中',
    //     checkedValue: 0,
    //     id: 'id',
    //     name: 'CellStatusSwitch',
    //     path: 'distribution/spread/status',
    //     reload: init,
    //     unCheckedChildren: '已失效',
    //     unCheckedValue: 1,
    //   },
    //   field: 'status',
    //   title: '状态',
    //   width: 200,
    // },
    {
      field: 'alias_status',
      slots: {
        default: ({ row: { alias_status } }: { row: DistributionUsedInfo }) => {
          const textMap = {
            0: '生效中',
            1: '已失效',
            2: '审核中',
            3: '审核不通过',
          };
          const colorMap = {
            0: 'success',
            1: 'error',
            2: 'processing',
            3: 'error',
          };
          return renderTag(alias_status, textMap, colorMap);
        },
      },
      title: '状态',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ] as VxeGridProps['columns'];

export const drawerColumns = (init: () => void) => [
  {
    field: 'post_date',
    title: '日期',
  },
  {
    field: 'post_link',
    title: '链接',
  },
  {
    cellRender: {
      authCode: ['distribution:spread:status'],
      checkedChildren: '审核通过',
      checkedValue: 1,
      id: 'id',
      name: 'CellStatusSwitch',
      path: 'distribution/spread/backfill/status',
      reload: init,
      unCheckedChildren: '审核中',
      unCheckedValue: 0,
    },
    field: 'status',
    title: '状态',
    width: 200,
  },
];
