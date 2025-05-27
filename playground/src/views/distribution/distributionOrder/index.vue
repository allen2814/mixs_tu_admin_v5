<script setup lang="ts">
import type { DistributionOrderInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionOrderListApi } from '#/api';

import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<DistributionOrderInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        const res = await getDistributionOrderListApi(params);
        return res;
      },
    },
    sort: true,
  },
};
const [Grid] = useVbenVxeGrid({ formOptions, gridOptions });
</script>

<template>
  <div class="p-2">
    <Grid />
  </div>
</template>
