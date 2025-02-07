import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const renderTag = (
  value: number,
  textMap: { [key: string]: string },
  colorMap: { [key: string]: string },
) => {
  const valueStr = String(value) as keyof typeof textMap;
  return h(Tag, { color: colorMap[valueStr] }, () => textMap[valueStr]);
};

export const columns: VxeGridProps['columns'] = [
  {
    field: 'id',
    title: 'ID',
  },
  {
    field: 'name',
    title: '名称',
  },
  {
    field: 'sort_order',
    title: '排序',
  },
  {
    field: 'intro',
    title: '备注',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
    width: '15%',
  },
];
