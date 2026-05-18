import type { useVbenVxeGrid } from '@vben/plugins/vxe-table';

import { watch } from 'vue';

type GridApi = ReturnType<typeof useVbenVxeGrid>[1];

type TabReloadOptions = {
  /** Tab 切换时更新表格配置（如列、表单 schema） */
  onTabChange?: () => void;
};

/**
 * Tab 切换时保留搜索表单，用当前条件重新请求列表
 */
export function useTabPropReload(
  gridApi: GridApi,
  propGetter: () => unknown,
  options?: TabReloadOptions,
) {
  watch(propGetter, () => {
    options?.onTabChange?.();
    gridApi.reload();
  });
}
