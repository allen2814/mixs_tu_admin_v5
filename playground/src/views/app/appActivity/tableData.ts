import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge } from 'ant-design-vue';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'position_id',
    formatter: ({ row }) => {
      switch (row.position_id) {
        case 1: {
          return '首页活动位';
        }
        case 2: {
          return 'Tab首页活动位';
        }
        case 3: {
          return '小说活动位';
        }
        case 5: {
          return '接单活动位';
        }
        case 6: {
          return '广场活动位';
        }
        case 7: {
          return '免费听活动位';
        }
        case 8: {
          return '书城Tab活动位';
        }
        default: {
          return '其他';
        }
      }
    },
    title: '位置',
  },
  {
    cellRender: { name: 'CellImage' },
    field: 'image',
    title: '图片',
  },
  {
    field: 'link_type',
    formatter: ({ row }) => (row.link_type === 1 ? '站内' : '站外'),
    title: '链接类型',
  },
  {
    field: 'link_url',
    title: '链接地址',
  },
  {
    field: 'sort_order',
    title: '排序',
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
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'start_time',
    title: '生效时间',
  },
  {
    field: 'end_time',
    title: '失效时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
