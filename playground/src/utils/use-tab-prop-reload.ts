import type { Ref } from 'vue';

import type { useVbenVxeGrid } from '@vben/plugins/vxe-table';

import { nextTick } from 'vue';

type GridApi = ReturnType<typeof useVbenVxeGrid>[1];

export type ColumnVisibilityRule = {
  field: string;
  visible: () => boolean;
};

export type TabReloadOptions = {
  /** 仅改 column.visible，不调用 refreshColumn / reloadColumn */
  columnVisibility?: ColumnVisibilityRule[];
  /** 更新表单 schema 等（勿在此改 columns，易致 insertBefore 报错） */
  onTabChange?: () => void;
};

export type TabTableExpose = {
  reload?: () => Promise<void> | void;
  /** 父组件在 Card @tab-change 中调用 */
  reloadOnTabChange?: () => Promise<void>;
};

/** 同步列显隐，不触发 vxe 列 DOM 重建 */
export function applyColumnVisibility(
  gridApi: GridApi,
  rules: ColumnVisibilityRule[],
) {
  const grid = gridApi.grid as {
    getColumnByField?: (field: string) => null | { visible?: boolean };
  };
  if (!grid?.getColumnByField) return;

  for (const { field, visible } of rules) {
    const column = grid.getColumnByField(field);
    if (!column) continue;
    column.visible = visible();
  }
}

/**
 * 延迟到下一宏任务再 query，避免与 Vue / vxe 同一帧改 DOM 导致 insertBefore 报错
 */
export async function runTabGridQuery(gridApi: GridApi) {
  await nextTick();
  await new Promise<void>((resolve) => {
    setTimeout(async () => {
      try {
        await gridApi.query();
      } catch (error) {
        console.error('[runTabGridQuery] query failed:', error);
        try {
          await gridApi.reload();
        } catch (reloadError) {
          console.error('[runTabGridQuery] reload failed:', reloadError);
        }
      }
      resolve();
    }, 0);
  });
}

/** Tab 切换后刷新列表（保留搜索条件） */
export async function reloadGridOnTabChange(
  gridApi: GridApi,
  options?: TabReloadOptions,
) {
  if (options?.columnVisibility?.length) {
    applyColumnVisibility(gridApi, options.columnVisibility);
  }
  options?.onTabChange?.();
  await runTabGridQuery(gridApi);
}

/** 在 table 内创建，通过 defineExpose 暴露给父级 */
export function createTabTableReload(
  gridApi: GridApi,
  options?: TabReloadOptions,
) {
  return async function reloadOnTabChange() {
    await reloadGridOnTabChange(gridApi, options);
  };
}

/** 父组件 index.vue 在 tab-change 里调用 */
export async function triggerTabTableReload(
  tableRef: Ref<null | TabTableExpose | undefined>,
) {
  await nextTick();
  await tableRef.value?.reloadOnTabChange?.();
}
