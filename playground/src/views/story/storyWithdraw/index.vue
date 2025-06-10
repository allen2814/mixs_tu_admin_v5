<script setup lang="ts">
import type { VxeGridProps } from '#/adapter/vxe-table';
import type { RowType } from '#/views/common/vxeTable/gridOptions';

import { Page } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getStoryWithdrawListApi } from '#/api';

import { columns } from './tableData';

const gridOptions: VxeGridProps<RowType> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        const res = await getStoryWithdrawListApi(params);
        return res;
      },
    },
  },
};
const [Grid] = useVbenVxeGrid({ gridOptions });
</script>

<template>
  <Page auto-content-height>
    <Grid />
  </Page>
</template>
