import type { VxeGridApi } from '@vben/plugins/vxe-table';

import { nextTick } from 'vue';

import { useStoryListCacheStore } from '#/store/story-list-cache';

/** 进入目录页前保存列表筛选、分页、排序与 Tab */
export async function saveStoryListState(
  gridApi: VxeGridApi,
  activeTab: string,
) {
  const formValues = (await gridApi.formApi.getValues()) ?? {};
  const proxyInfo = gridApi.grid?.getProxyInfo?.();
  const pager = proxyInfo?.pager ?? { currentPage: 1, pageSize: 10 };
  const sortCols = gridApi.grid?.getSortColumns?.() ?? [];
  const primarySort = sortCols[0];

  useStoryListCacheStore().save({
    activeTab,
    formValues,
    pager: {
      currentPage: pager.currentPage ?? 1,
      pageSize: pager.pageSize ?? 10,
    },
    sort: primarySort
      ? {
          field: primarySort.field,
          order: primarySort.order,
        }
      : undefined,
  });
}

/** 从目录返回后恢复列表状态，返回恢复的 Tab key，无缓存时返回 null */
export async function restoreStoryListState(
  gridApi: VxeGridApi,
): Promise<null | string> {
  const store = useStoryListCacheStore();
  const cached = store.peek();
  if (!cached) {
    return null;
  }

  await gridApi.formApi.setValues(cached.formValues);
  gridApi.formApi.setLatestSubmissionValues(cached.formValues);

  await nextTick();
  await gridApi.query({
    page: cached.pager,
    sort: cached.sort ?? {},
  });

  store.markRestored();
  return cached.activeTab;
}
