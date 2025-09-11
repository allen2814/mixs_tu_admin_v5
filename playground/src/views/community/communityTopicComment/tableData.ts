import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

// 将阿拉伯数字转换为中文数字
const convertToChineseNumber = (num: number): string => {
  const chineseNumbers = [
    '零',
    '一',
    '二',
    '三',
    '四',
    '五',
    '六',
    '七',
    '八',
    '九',
  ];
  const units = ['', '十', '百', '千', '万'];

  if (num === 0) return '零';
  if (num < 0) return `负${convertToChineseNumber(-num)}`;

  let result = '';
  let unitIndex = 0;

  while (num > 0) {
    const digit = num % 10;
    if (digit !== 0) {
      result = `${chineseNumbers[digit]}${units[unitIndex]}${result}`;
    } else if (result && !result.startsWith('零')) {
      result = `零${result}`;
    }
    num = Math.floor(num / 10);
    unitIndex++;
  }
  if (result.startsWith('一十')) {
    result = result.slice(1);
  }
  return result;
};

export const columns = (init: () => void) =>
  [
    {
      field: 'topic.title',
      title: '标题',
      width: '10%',
    },
    {
      cellRender: {
        name: 'CellUserInfo',
      },
      field: 'user_info',
      title: '作者',
      width: '15%',
    },
    {
      field: 'content',
      title: '内容',
      width: '20%',
    },
    {
      field: 'original_content',
      title: '原文',
      width: '20%',
    },

    {
      field: 'level',
      formatter: ({ row }) => {
        const level = row?.level;
        if (level === undefined || level === null) return '';
        const chineseLevel = convertToChineseNumber(level);
        return `${chineseLevel}级评论`;
      },
      title: '评论层级',
      width: '10%',
    },
    {
      field: 'floor_no',
      title: '楼层号',
      width: '10%',
    },
    {
      field: 'status',
      slots: {
        default: ({ row }) => {
          const typeMap: { [key: string]: string } = {
            '-1': '未通过',
            '0': '待审核',
            '1': '通过',
          };
          const type = typeMap[row?.status as keyof typeof typeMap] || '';
          return h('span', {}, type);
        },
      },
      title: '状态',
      width: '10%',
    },
    {
      field: 'created_at',
      title: '发布时间',
      width: '10%',
    },
    {
      cellRender: {
        authCode: ['social:topic:comment:update'],
        checkedChildren: '已审核',
        checkedValue: '1',
        fieldValue: 'review',
        id: 'id',
        name: 'CellStatusSwitch',
        path: '/social/topic/reply/review',
        reload: init,
        unCheckedChildren: '未审核',
        unCheckedValue: '2',
      },
      field: 'review',
      title: '审核状态',
      width: '10%',
    },
    {
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
      width: '10%',
    },
  ] as VxeGridProps['columns'];
