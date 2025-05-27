<script setup lang="ts">
import type { DistributionUsedInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionUsedListApi } from '#/api';

import { columns } from './tableData';

// const formOptions: VbenFormProps = {
//   collapsed: false,
//   schema: filterSchema,
//   showCollapseButton: true,
//   submitOnEnter: true,
// };

const gridOptions: VxeGridProps<DistributionUsedInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        const res = await getDistributionUsedListApi(params);
        return res;
      },
    },
  },
};
const [Grid] = useVbenVxeGrid({ gridOptions });
</script>

<template>
  <div class="p-2">
    <Grid />
  </div>
</template>
