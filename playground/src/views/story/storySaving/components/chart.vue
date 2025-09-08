<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref } from 'vue';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

import { getStorySavingIncomeListApi } from '#/api';

const props = defineProps<{
  type?: number;
  userStoryId: string;
}>();
const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

const initChart = async () => {
  const data = await getStorySavingIncomeListApi({
    type: props.type,
    user_story_id: props.userStoryId,
  });
  await renderEcharts({
    legend: {
      data: ['收入', '增长趋势'],
      right: '5%',
    },
    series: [
      {
        data: data?.money_arr || [0],
        label: {
          color: '#666',
          fontSize: 12,
          formatter: '{c}',
          position: 'top',
          show: true,
        },
        name: '收入',
        type: 'bar',
      },
      {
        data: data?.money_arr || [0],
        lineStyle: {
          width: 3,
        },
        name: '增长趋势',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        type: 'line',
      },
    ],
    title: {
      text: '稿费月度收入',
    },
    tooltip: {
      axisPointer: {
        type: 'shadow',
      },
      formatter(params: any) {
        let result = `${params?.[0]?.axisValue}月<br/>`;
        params.forEach((item: any) => {
          result += `${item.marker} ${item.seriesName}: ${item.value} 元<br/>`;
        });
        return result;
      },
      trigger: 'axis',
    },
    xAxis: {
      data: data?.date_arr || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      name: '月份',
      nameLocation: 'end',
      nameTextStyle: {
        fontWeight: 'bold',
      },
      type: 'category',
    },
    yAxis: {
      name: '单位：元',
      nameLocation: 'end',
      nameTextStyle: {
        fontWeight: 'bold',
      },
      type: 'value',
    },
  });
};

onMounted(async () => {
  await initChart();
});
</script>

<template>
  <EchartsUI ref="chartRef" />
</template>
