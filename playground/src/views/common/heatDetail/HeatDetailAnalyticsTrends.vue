<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref } from 'vue';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

const { chartApi, chartIdKey, entityId, num, title } = defineProps<{
  chartApi: (params: any) => Promise<any>;
  chartIdKey: string;
  entityId: number;
  num: string;
  title: string;
}>();
const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

onMounted(async () => {
  const res = await chartApi({
    [chartIdKey]: entityId,
    num,
  });

  renderEcharts({
    grid: {
      bottom: '10%',
      containLabel: true,
      left: '1%',
      right: '8%',
    },
    legend: {
      data: ['数据'],
    },
    series: [
      {
        data: res?.yAxis,
        name: '热度值',
        smooth: true,
        stack: '总量',
        type: 'line',
      },
    ],
    title: {
      text: `${title ?? ''}折线图`,
    },
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      boundaryGap: false,
      data: res?.xAxis,
      type: 'category',
    },
    yAxis: {
      type: 'value',
    },
  });
});
</script>

<template>
  <EchartsUI ref="chartRef" />
</template>
