import type { SystemAttachmentInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Image, message } from 'ant-design-vue';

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
    field: 'image_url',
    slots: {
      default: ({
        row: { storage_mode, url },
      }: {
        row: SystemAttachmentInfo;
      }) => {
        const imageUrl = attachUrl(url, `${storage_mode}s`);
        const handleCopy = async () => {
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(imageUrl);
              message.success('已复制到剪贴板');
            } else {
              // 备用方法
              const textArea = document.createElement('textarea');
              textArea.value = imageUrl;
              textArea.style.position = 'fixed';
              textArea.style.opacity = '0';
              document.body.append(textArea);
              textArea.select();
              document.execCommand('copy');
              textArea.remove();
              message.success('已复制到剪贴板');
            }
          } catch {
            message.error('复制失败');
          }
        };
        return h(
          'div',
          {
            onClick: handleCopy,
            style: {
              color: '#1890ff',
              cursor: 'pointer',
              maxWidth: '300px',
              textDecoration: 'underline',
              wordBreak: 'break-all',
            },
            title: '点击复制',
          },
          imageUrl,
        );
      },
    },
    title: '图片地址',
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
    slots: {
      default: ({
        row: { mime_type, size_info },
      }: {
        row: SystemAttachmentInfo;
      }) => {
        return h('div', { style: 'line-height: 1.5;' }, [
          h('div', mime_type || '-'),
          h(
            'div',
            { style: 'color: #999; font-size: 12px;' },
            size_info || '-',
          ),
        ]);
      },
    },
    title: '文件类型/大小',
  },
  {
    field: 'storage_path',
    title: '存储路径',
  },
  {
    field: 'created_at',
    title: '创建时间',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
];
