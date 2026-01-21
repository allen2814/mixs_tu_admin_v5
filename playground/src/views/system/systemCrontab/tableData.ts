import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderTag } from '#/views/common/tag';

export const columns = [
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
    cellRender: {
      authCode: ['social:story:change_status'],
      checkedChildren: '启用',
      checkedValue: '1',
      id: 'id',
      name: 'CellStatusSwitch',
      path: '/setting/crontab/changeStatus',
      unCheckedChildren: '停用',
      unCheckedValue: '2',
    },
    field: 'status',
    title: '状态',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];

export const customColumns: VxeGridProps['columns'] = [
  {
    field: 'name',
    title: '剧集名称',
  },
  ...(Array.isArray(columns) ? columns : []).filter(
    (it) => !['name', 'rule', 'target', 'type'].includes(it.field as string),
  ),
];

export const logColumns: VxeGridProps['columns'] = [
  {
    field: 'created_at',
    title: '执行时间',
  },
  {
    field: 'target',
    title: '执行目标',
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const value = row.status;
        const textMap = { 1: '成功', 2: '失败' };
        const colorMap = { 1: '#38b48b', 2: '#e83929' };
        return renderTag(value, textMap, colorMap);
      },
    },
    title: '执行结果',
  },
  {
    field: 'exception_info',
    title: '异常信息',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
