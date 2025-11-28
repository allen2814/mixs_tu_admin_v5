import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'invitation_code',
    title: '邀请码',
  },
  {
    field: 'is_use',
    slots: {
      default: ({ row }) => {
        const text = row?.is_use === 1 ? '是' : '否';
        const color = row?.is_use === 1 ? 'green' : 'red';
        return h(Badge, { color, text });
      },
    },
    title: '是否使用',
  },
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        { label: '使用用户', value: 'user.nickname' },
        { label: 'ID', value: 'user.user_id' },
      ],
    },
    field: 'user',
    title: '使用用户',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'updated_at',
    title: '更新时间',
  },
] as VxeGridProps['columns'];
