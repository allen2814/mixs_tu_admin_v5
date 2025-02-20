import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderTag } from '#/views/common/tag';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '任务名称',
  },
  {
    field: 'type',
    slots: {
      default: ({ row }) => {
        const value = row.type;
        const textMap = {
          1: '命令任务',
          2: '类任务',
          3: 'URL任务',
          4: 'PHP脚本任务',
        };
        const colorMap = {
          1: '#b7d332',
          2: '#108b96',
          3: '#895b8a',
          4: '#c7dc68',
        };
        return renderTag(value, textMap, colorMap);
      },
    },
    title: '任务类型',
  },
  {
    field: 'rule',
    title: '任务规则',
  },
  {
    field: 'target',
    title: '调用目标',
  },
  {
    field: 'singleton',
    formatter: ({ row }) => {
      return row.singleton === 1 ? '是' : '否';
    },
    title: '单次执行',
  },
  {
    field: 'status',
    title: '状态',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];

export const customColumns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '剧集名称',
  },
  ...(Array.isArray(columns) ? columns : []).filter(
    (it) => !['name', 'rule', 'target', 'type'].includes(it.field as string),
  ),
];
