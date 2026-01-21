import type { AlbumCvtheaterInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Image, Tag } from 'ant-design-vue';

export const columns = [
  {
    field: 'image_url',
    slots: {
      default: ({ row: { image_url } }: { row: AlbumCvtheaterInfo }) => {
        return h(Image, { class: 'max-h-20', src: image_url });
      },
    },
    title: 'CV图',
  },
  {
    field: 'cv_name',
    title: '关联CV',
  },
  {
    field: 'album_name',
    slots: {
      default: ({ row }: { row: AlbumCvtheaterInfo }) => {
        if (!Array.isArray(row.album_name)) {
          return '';
        }
        return h(
          'div',
          { class: 'flex flex-wrap' },
          row.album_name.map((item: string) =>
            h(Tag, { class: 'mr-2', color: 'blue' }, item),
          ),
        );
      },
    },
    title: '关联剧集',
  },
  {
    field: 'status',
    slots: {
      default: ({ row: { status } }: { row: AlbumCvtheaterInfo }) => {
        const origin = status === 1;
        const title = origin ? '正常' : '禁用';
        const color = origin ? '#c3d825' : '#00a497';
        return h(Tag, { color }, () => title);
      },
    },
    title: '状态',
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
    field: 'sort',
    slots: { default: 'edit_num' },
    title: '排序',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
  },
] as VxeGridProps['columns'];
