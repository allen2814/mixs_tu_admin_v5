import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge } from 'ant-design-vue';

export const getColumns = (appType: number): VxeGridProps['columns'] => {
  const baseColumns: VxeGridProps['columns'] = [
    {
      field: 'version',
      title: '版本号',
      width: 150,
    },
    {
      field: 'update_log',
      title: '更新日志',
    },
    {
      field: 'update_time',
      title: '更新时间',
    },
    {
      field: 'app_type',
      slots: {
        default: ({ row }) => {
          const color = row.app_type === 1 ? 'red' : 'green';
          const texts = row.app_type === 1 ? 'Android' : 'Ios';
          return h(Badge, { color, text: texts });
        },
      },
      title: '应用类型',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ];

  // Android 需要显示构建号、下载地址、文件MD5值
  if (appType === 1) {
    baseColumns.unshift({
      field: 'build_number',
      title: '构建号',
      width: 150,
    });
    baseColumns.splice(3, 0, {
      field: 'url',
      title: '下载地址',
    });
    baseColumns.splice(6, 0, {
      field: 'salt',
      title: '文件MD5值',
    });
  }

  return baseColumns;
};
