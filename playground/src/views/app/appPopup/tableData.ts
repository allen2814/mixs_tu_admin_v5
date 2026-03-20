import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge } from 'ant-design-vue';

import { PublishPosition } from './typings';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'title',
    title: '弹窗名称',
  },
  {
    field: 'image',
    slots: {
      default: 'images',
    },
    title: '图片',
  },
  {
    field: 'publish_position',
    formatter: ({ row }) => {
      const map: Record<string, string> = {
        [PublishPosition.Bottom]: '底部',
        [PublishPosition.Center]: '居中',
      };
      return map[row.publish_position] ?? row.publish_position;
    },
    title: '弹出位置',
  },
  {
    field: 'duration',
    title: '弹出间隔(秒)',
  },
  {
    field: 'limit',
    title: '单日次数上限',
  },
  {
    field: 'platform',
    title: '手机系统',
  },
  {
    field: 'show_route',
    title: '展示路由',
  },
  {
    field: 'redirect_route',
    title: '跳转路由',
  },
  {
    field: 'user_select',
    formatter: ({ row }) => {
      const map: Record<number, string> = {
        1: '只弹新用户',
        2: '排除新用户',
        3: '全部用户',
      };
      return map[row.user_select] ?? row.user_select;
    },
    title: '用户筛选',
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
