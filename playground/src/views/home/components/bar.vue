<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref } from 'vue';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

const initChart = async () => {
  await renderEcharts({
    legend: {
      data: ['充值金额', '增长趋势'],
      right: '5%',
    },
    series: [
      {
        data: [
          4.9, 10.7, 13.6, 25.6, 14.4, 15.2, 33.4, 17.9, 16.4, 15.1, 20.7, 31.8,
          28,
        ],
        label: {
          color: '#666',
          fontSize: 12,
          formatter: '{c} 万',
          position: 'top',
          show: true,
        },
        name: '充值金额',
        type: 'bar',
      },
      {
        data: [
          4.9, 8.7, 11.6, 25.6, 12.4, 11.2, 33.4, 14.9, 16.4, 15.1, 17.7, 31.8,
          28,
        ],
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
      text: '月度充值收益数据',
    },
    tooltip: {
      axisPointer: {
        type: 'shadow',
      },
      formatter(params: any) {
        let result = `${params?.[0]?.axisValue}月<br/>`;
        params.forEach((item: any) => {
          result += `${item.marker} ${item.seriesName}: ${item.value} 万<br/>`;
        });
        return result;
      },
      trigger: 'axis',
    },
    xAxis: {
      data: [6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6],
      name: '月份',
      nameLocation: 'end',
      nameTextStyle: {
        fontWeight: 'bold',
      },
      type: 'category',
    },
    yAxis: {
      name: '单位：万',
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
