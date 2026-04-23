import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'platform',
    formatter: ({ row }) => {
      const platformMap: Record<string, string> = {
        app: 'APP',
        mini: '小程序',
        web: 'Web',
        wx: '微信',
      };
      return platformMap[row.platform] || row.platform;
    },
    title: '平台',
  },
  {
    field: 'name',
    title: '客服名称',
  },
  {
    field: 'type',
    formatter: ({ row }) => {
      const t = row.type ?? 1;
      return t === 1 ? '平台客服' : '销售';
    },
    title: '类型',
  },
  {
    cellRender: { name: 'CellImage' },
    field: 'avatar',
    title: '客服头像',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const text = row?.status === 1 ? '启用' : '禁用';
        const color = row?.status === 1 ? 'green' : 'red';
        return h(Badge, { color, text });
      },
    },
    title: '状态',
  },
  {
    field: 'remark',
    title: '备注',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'updated_at',
    title: '更新时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
