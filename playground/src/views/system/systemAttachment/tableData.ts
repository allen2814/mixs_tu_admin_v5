import type { SystemAttachmentInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Image } from 'ant-design-vue';

import { attachUrl } from '#/views/common/format';
import { renderTag } from '#/views/common/tag';

export const columns: VxeGridProps['columns'] = [
  {
    field: 'url',
    slots: {
      default: ({
        row: { storage_mode, url },
      }: {
        row: SystemAttachmentInfo;
      }) => {
        return h(Image, {
          height: 100,
          src: attachUrl(url, `${storage_mode}s`),
        });
      },
    },
    title: '预览',
  },
  {
    field: 'object_name',
    title: '文件名',
  },
  {
    field: 'origin_name',
    title: '原文件名',
  },
  {
    field: 'storage_mode',
    slots: {
      default: ({ row: { storage_mode } }: { row: SystemAttachmentInfo }) => {
        const textMap = {
          1: '本地存储',
          2: '阿里云',
          3: '七牛云',
          4: '腾讯云',
        };
        const colorMap = {
          1: '#1890ff',
          2: '#f50',
          3: '#87d068',
          4: '#2db7f5',
        };
        return renderTag(storage_mode, textMap, colorMap);
      },
    },
    title: '存储方式',
  },
  {
    field: 'mime_type',
    title: '文件类型',
  },
  {
    field: 'storage_path',
    title: '存储路径',
  },
  {
    field: 'size_info',
    title: '文件大小',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    slots: { default: 'action' },
    title: '操作',
  },
];
