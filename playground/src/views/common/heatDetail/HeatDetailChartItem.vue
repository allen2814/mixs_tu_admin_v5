<script lang="ts" setup>
import type { TabOption } from '@vben/types';

import { AnalysisChartsTabs } from '@vben/common-ui';

import HeatDetailAnalyticsTrends from './HeatDetailAnalyticsTrends.vue';

const { chartApi, chartIdKey, entityId } = defineProps<{
  chartApi: (params: any) => Promise<any>;
  chartIdKey: string;
  entityId: number;
}>();

const chartTabs: TabOption[] = [
  {
    label: '7天趋势',
    value: '7',
  },
  {
    label: '30天趋势',
    value: '30',
  },
  {
    label: '全部',
    value: '90',
  },
];
</script>

<template>
  <div class="p-2">
    <AnalysisChartsTabs :tabs="chartTabs">
      <template v-for="tab in chartTabs" :key="tab.value" #[tab.value]>
        <HeatDetailAnalyticsTrends
          :chart-api="chartApi"
          :chart-id-key="chartIdKey"
          :entity-id="entityId"
          :num="tab.value"
          :title="tab.label"
        />
      </template>
    </AnalysisChartsTabs>
  </div>
</template>
