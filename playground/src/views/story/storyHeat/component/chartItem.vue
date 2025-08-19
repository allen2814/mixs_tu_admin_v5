<script lang="ts" setup>
import type { TabOption } from '@vben/types';

import { AnalysisChartsTabs } from '@vben/common-ui';

import AnalyticsTrends from './analytics-trends.vue';

const { storyId } = defineProps<{
  storyId: number;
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
        <AnalyticsTrends
          :story-id="storyId"
          :num="tab.value"
          :title="tab.label"
        />
      </template>
    </AnalysisChartsTabs>
  </div>
</template>
