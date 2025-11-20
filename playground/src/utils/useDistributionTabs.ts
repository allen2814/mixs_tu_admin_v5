import { computed } from 'vue';

import { useAccess } from '@vben/access';

/**
 * 生成分销模块的标签页列表，根据权限过滤
 * @param prefix 权限码前缀，如 'distribution:withdraw', 'distribution:check', 'distribution:order'
 * @returns 过滤后的标签页列表
 */
export function useDistributionTabs(prefix: string = 'distribution:withdraw') {
  const { hasAccessByCodes } = useAccess();

  const hasAccess = hasAccessByCodes([`${prefix}:payself`]);
  const hasAccess1 = hasAccessByCodes([`${prefix}:user`]);
  const hasAccess2 = hasAccessByCodes([`${prefix}:stud`]);

  const tabList = computed(() => {
    return [
      {
        disabled: !hasAccess1,
        key: '1',
        tab: '推广达人',
      },
      {
        disabled: !hasAccess2,
        key: '2',
        tab: '培训学员',
      },
      {
        disabled: !hasAccess,
        key: '3',
        tab: '往期学员',
      },
    ].filter((item) => !item.disabled);
  });

  const defaultActiveKey = computed(() => {
    return tabList.value[0]?.key || '1';
  });

  return {
    defaultActiveKey,
    tabList,
  };
}
