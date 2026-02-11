import type { ActiveQuestionItemInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { EllipsisText } from '@vben/common-ui';

import { Tooltip } from 'ant-design-vue';

function getQuestionTooltipLines(row: ActiveQuestionItemInfo): string[] {
  const line = (prefix: string, value: null | string | undefined) =>
    value !== undefined && value !== null && value !== ''
      ? `${prefix}：${value}`
      : '';
  const opt = row.option ?? [];
  const byVal = (v: string) =>
    opt.find((o) => String(o.value).toUpperCase() === v)?.name ?? '';
  return [
    line('题干', row.album_title ?? undefined),
    line('A', byVal('A') || undefined),
    line('B', byVal('B') || undefined),
    line('C', byVal('C') || undefined),
    line('D', byVal('D') || undefined),
    line('答案', row.answer ?? undefined),
  ].filter(Boolean);
}

export const questionColumns: VxeGridProps['columns'] = [
  {
    field: 'album.album_series_name',
    slots: {
      default: ({ row }: { row: ActiveQuestionItemInfo }) =>
        row.album?.album_series_name ?? row.album?.name ?? '-',
    },
    title: '关联剧集',
    width: 140,
  },
  {
    field: 'album_cover',
    slots: {
      default: ({ row }: { row: ActiveQuestionItemInfo }) => {
        const cover = row.album?.cover;
        if (!cover) return '-';
        return h('img', {
          src: cover,
          style: {
            maxHeight: '50px',
            maxWidth: '50px',
            objectFit: 'cover',
            verticalAlign: 'middle',
          },
        });
      },
    },
    title: '剧集封面',
    width: 100,
  },
  {
    field: 'album_remark',
    slots: {
      default: ({ row }: { row: ActiveQuestionItemInfo }) => {
        const text = row.album_remark ?? '';
        return h(
          EllipsisText,
          { key: `album_remark-${row.id ?? row.album_id ?? 0}`, line: 2 },
          text,
        );
      },
    },
    title: '剧集简介',
    width: 140,
  },
  {
    field: 'album_title',
    slots: {
      default: ({ row }: { row: ActiveQuestionItemInfo }) => {
        const stemText = row.album_title ?? '';
        const tooltipLines = getQuestionTooltipLines(row);
        const tooltipContent = h(
          'div',
          { style: { textAlign: 'left', whiteSpace: 'pre-line' } },
          tooltipLines.join('\n'),
        );
        return h(
          Tooltip,
          { title: tooltipContent },
          {
            default: () =>
              h(
                'span',
                { style: { color: '#1677ff', cursor: 'pointer' } },
                stemText || '-',
              ),
          },
        );
      },
    },
    title: '题目/题干/答案',
    width: 180,
  },
  {
    field: 'answer',
    title: '答案',
    width: 80,
  },
  {
    field: 'show_time',
    slots: {
      default: ({ row }: { row: ActiveQuestionItemInfo }) => {
        return h('div', [
          h('div', `开始: ${row.show_start_at ?? ''}`),
          h('div', `结束: ${row.show_end_at ?? ''}`),
        ]);
      },
    },
    title: '题目展示区间',
    width: 260,
  },
  {
    field: 'answer_time',
    slots: {
      default: ({ row }: { row: ActiveQuestionItemInfo }) => {
        return h('div', [
          h('div', `开始: ${row.answer_start_at ?? ''}`),
          h('div', `结束: ${row.answer_end_at ?? ''}`),
        ]);
      },
    },
    title: '题目答题区间',
    width: 260,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 160,
  },
];
