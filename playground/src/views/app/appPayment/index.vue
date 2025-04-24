<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { PromotionRewardChild } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref, watch } from 'vue';

import { Page } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getAppPaymentListApi } from '#/api';

import Chart from './component/chart.vue';
import { filterSchema } from './formData';
import { baseColumns } from './tableData';

// 添加对 Chart 组件的引用
const chartRef = ref();

const currentColumns = ref<VxeGridProps['columns']>(baseColumns);

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps = {
  columns: currentColumns.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const response = await getAppPaymentListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
        const lastItem = response?.items.at(-1);
        const children = lastItem?.detail || [];
        const newColumns = [
          ...(baseColumns || []),
          ...children.map((_: PromotionRewardChild, index: number) => ({
            cellRender: { index, name: 'CellReward' },
            field: `children[${index}].date`,
            headerClassName: 'bold-header',
            title: `${index + 1}`,
            width: 150,
          })),
        ];
        currentColumns.value = newColumns;
        // 在获取数据后刷新图表
        chartRef.value?.refreshChart();
        return response;
      },
    },
  },
  showOverflow: false,
};

const [Grid, gridRef] = useVbenVxeGrid({ formOptions, gridOptions });

watch(currentColumns, (newData: VxeGridProps['columns']) => {
  if (gridRef.grid && newData && Array.isArray(newData)) {
    gridRef.grid.reloadColumn(newData);
  }
});
</script>
<template>
  <div class="flex flex-col lg:flex-row">
    <div class="w-full lg:w-3/5">
      <Page auto-content-height>
        <Grid />
      </Page>
    </div>
    <div class="w-full p-5 lg:w-2/5">
      <Page auto-content-height>
        <Chart ref="chartRef" />
      </Page>
    </div>
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}

:deep(.bold-header) {
  font-weight: bold;
  color: #088df6;
}
</style>
