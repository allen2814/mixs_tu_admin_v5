import type { AppDecorateInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Image } from 'ant-design-vue';

import { renderTag } from '#/views/common/tag';

export const columns = (): VxeGridProps['columns'] =>
  [
    {
      field: 'id',
      title: '装扮ID',
      width: '8%',
    },
    {
      field: 'name',
      title: '装扮名称',
      width: '12%',
    },
    {
      field: 'dress_type',
      slots: {
        default: ({ row: { dress_type } }: { row: AppDecorateInfo }) => {
          const textMap = {
            1: '身份铭牌',
            2: '头像框',
          };
          const colorMap = {
            1: 'processing',
            2: 'success',
          };
          return renderTag(dress_type, textMap, colorMap);
        },
      },
      title: '装扮类型',
      width: '8%',
    },
    {
      field: 'image',
      slots: {
        default: ({ row: { icon } }: { row: AppDecorateInfo }) => {
          if (!icon) return '';
          return h(Image, {
            preview: true,
            src: icon,
            style: { height: '40px', objectFit: 'contain', width: '60px' },
          });
        },
      },
      title: '图片',
      width: '8%',
    },
    {
      field: 'validity_type',
      slots: {
        default: ({ row }: { row: AppDecorateInfo }) => {
          // 固定有效期、相对有效期或永久
          if (row.valid_type === 2) {
            // 固定有效期
            return h('div', { class: 'text-sm' }, [
              h('div', {}, `开始: ${row.valid_start || ''}`),
              h('div', {}, `结束: ${row.valid_end || ''}`),
            ]);
          } else if (row.valid_type === 3) {
            // 相对有效期
            return h('div', {}, `${row.valid_relative || 0}天`);
          } else {
            // 永久
            return h('div', {}, '永久');
          }
        },
      },
      title: '有效期',
      width: '12%',
    },
    {
      field: 'status',
      slots: {
        default: ({ row: { status } }: { row: AppDecorateInfo }) => {
          const textMap = {
            0: '下架',
            1: '上架',
            2: '已过期',
          };
          const colorMap = {
            0: 'error',
            1: 'success',
            2: 'default',
          };
          return renderTag(status, textMap, colorMap);
        },
      },
      title: '状态',
      width: '8%',
    },
    {
      field: 'description',
      slots: {
        default: ({ row: { description, id } }: { row: AppDecorateInfo }) => {
          if (!description) return '';
          return h(
            EllipsisText,
            {
              key: `description-${id}`,
              line: 2,
              maxWidth: '200px',
              placement: 'top',
              tooltip: true,
            },
            {
              default: () => description || '',
              tooltip: () => description || '',
            },
          );
        },
      },
      title: '装扮介绍',
      width: '15%',
    },
    {
      field: 'remark',
      slots: {
        default: ({ row: { id, remark } }: { row: AppDecorateInfo }) => {
          if (!remark) return '';
          return h(
            EllipsisText,
            {
              key: `remark-${id}`,
              line: 2,
              maxWidth: '200px',
              placement: 'top',
              tooltip: true,
            },
            {
              default: () => remark,
              tooltip: () => remark,
            },
          );
        },
      },
      title: '备注',
      width: '15%',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: '12%',
    },
  ] as VxeGridProps['columns'];
