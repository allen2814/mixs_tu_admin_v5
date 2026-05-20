import { h } from 'vue';

import { CircleHelp } from '@vben/icons';

import { Tooltip } from 'ant-design-vue';
import dayjs from 'dayjs';

export function formatSecondsToHMS(seconds: number): string {
  if (!seconds) {
    return '';
  }
  const num = Number(seconds);
  const hours = Math.floor(num / 3600);
  const minutes = Math.floor((num % 3600) / 60);
  const secs = num % 60;
  if (hours === 0 && minutes === 0) {
    return `${secs}秒`;
  } else if (hours === 0) {
    return `${minutes}分${secs}秒`;
  } else {
    return `${hours}时${minutes}分${secs}秒`;
  }
}

// 日期范围配置
export const dateRangesConfig = {
  last7Days: {
    label: '近7天',
    value: [dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')],
  },
  last30Days: {
    label: '近30天',
    value: [dayjs().subtract(29, 'day').startOf('day'), dayjs().endOf('day')],
  },
  last90Days: {
    label: '近90天',
    value: [dayjs().subtract(89, 'day').startOf('day'), dayjs().endOf('day')],
  },
  last180Days: {
    label: '近180天',
    value: [dayjs().subtract(179, 'day').startOf('day'), dayjs().endOf('day')],
  },
  today: {
    label: '今天',
    value: [dayjs().startOf('day'), dayjs().endOf('day')],
  },
  yesterday: {
    label: '昨天',
    value: [
      dayjs().subtract(1, 'day').startOf('day'),
      dayjs().subtract(1, 'day').endOf('day'),
    ],
  },
};

// 生成日期范围对象，用于组件
export const dateRanges = Object.fromEntries(
  Object.entries(dateRangesConfig).map(([, config]) => [
    config.label,
    config.value,
  ]),
);

// 根据key获取日期范围
export const getDateRange = (key: keyof typeof dateRangesConfig) => {
  return dateRangesConfig[key]?.value;
};

// 获取默认日期范围（近30天）
export const getDefaultDateRange = (
  key: keyof typeof dateRangesConfig = 'last30Days',
) => {
  const dateRange = getDateRange(key);
  return dateRange?.map((date) => date.format('YYYY-MM-DD'));
};

export const createDateRangePickerProps = (
  options:
    | number
    | {
        defaultRange?: keyof typeof dateRangesConfig;
        maxDays?: number;
        placeholder?: string[];
        showTime?: boolean;
      } = 190,
) => {
  // 处理参数：支持数字或对象
  const config =
    typeof options === 'number'
      ? { maxDays: options }
      : { maxDays: 190, ...options };

  const { defaultRange, maxDays, placeholder, showTime } = config;

  return {
    // 限制最大日期跨度为指定天数
    disabledDate: (current: any) => {
      // 禁用今天之后的日期
      if (current && current.isAfter(dayjs(), 'day')) {
        return true;
      }
      // 禁用超过指定天数以前的日期
      if (
        current &&
        current.isBefore(dayjs().subtract(maxDays, 'day'), 'day')
      ) {
        return true;
      }
      return false;
    },
    format: showTime ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD',
    // 添加日期跨度验证
    onChange: (dates: any, _dateStrings: string[]) => {
      if (dates && dates.length === 2) {
        const [start, end] = dates;
        const diffDays = end.diff(start, 'day');
        if (diffDays > maxDays) {
          console.warn(`日期跨度不能超过${maxDays}天`);
          return false;
        }
      }
      return true;
    },
    ranges: dateRanges,
    valueFormat: showTime ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD',
    // 如果有默认范围，设置默认值
    ...(defaultRange && {
      defaultValue: getDateRange(defaultRange)?.map((date) =>
        showTime
          ? date.format('YYYY-MM-DD HH:mm:ss')
          : date.format('YYYY-MM-DD'),
      ),
    }),
    // 如果有占位符，设置占位符
    ...(placeholder && { placeholder }),
  };
};

export const createHeaderWithTooltip = (title: string, tooltip: string) => {
  return h('span', { class: 'flex items-center justify-center' }, [
    title,
    h(
      Tooltip,
      { title: tooltip },
      {
        default: () =>
          h(CircleHelp, {
            class: 'size-4 ml-1',
          }),
      },
    ),
  ]);
};

export * from './const';
export { useActivatedReload } from './use-activated-reload';
export {
  restoreStoryListState,
  saveStoryListState,
} from './use-story-list-cache';
export {
  applyColumnVisibility,
  createTabTableReload,
  reloadGridOnTabChange,
  runTabGridQuery,
  triggerTabTableReload,
} from './use-tab-prop-reload';
export type {
  ColumnVisibilityRule,
  TabTableExpose,
} from './use-tab-prop-reload';
export { useDistributionTabs } from './useDistributionTabs';
