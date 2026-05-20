import { nextTick, onActivated, onMounted, ref } from 'vue';

import { useVbenVxeGrid } from '@vben/plugins/vxe-table';

/**
 * 用于处理 keep-alive 组件激活时重新加载数据的 composable
 * 避免首次加载时 onActivated 与 onMounted 的 init() 重复查询
 *
 * @param gridApi - VxeGridApi 实例（从 useVbenVxeGrid 返回的第二个元素）
 */
export function useActivatedReload(
  gridApi: ReturnType<typeof useVbenVxeGrid>[1],
  options?: { useQuery?: boolean },
) {
  // 标记是否是首次激活，用于区分首次加载和后续激活
  const isFirstActivated = ref(true);

  onMounted(() => {
    // 首次挂载后，标记为非首次激活
    // 使用 nextTick 确保在 onActivated 之后执行
    nextTick(() => {
      isFirstActivated.value = false;
    });
  });

  // 组件激活时（keep-alive 切换回来时）重新请求数据
  // 只有在非首次激活时才执行查询，避免与 onMounted 的 init() 重复查询
  onActivated(() => {
    if (isFirstActivated.value) {
      // 首次激活时，标记为非首次，下次激活时就会执行查询
      isFirstActivated.value = false;
    } else {
      // query 保留当前页码；reload 会回到第一页
      if (options?.useQuery) {
        gridApi.query();
      } else {
        gridApi.reload();
      }
    }
  });
}
