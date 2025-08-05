<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref } from 'vue';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

const initChart = async () => {
  await renderEcharts({
    legend: {
      data: ['包月数', '增长趋势'],
      right: '5%',
    },
    series: [
      {
        data: [
          3275, 3863, 6327, 6202, 6903, 9132, 8011, 6831, 7914, 8790, 9232,
          9104, 11_032,
        ],
        label: {
          color: '#666',
          fontSize: 12,
          formatter: '{c} 人',
          position: 'top',
          show: true,
        },
        name: '包月数',
        type: 'bar',
      },
      {
        data: [
          3275, 3863, 6327, 6202, 6903, 9132, 8011, 6831, 7914, 8790, 9232,
          9104, 11_032,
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
      text: '连续包月趋势数据',
    },
    tooltip: {
      axisPointer: {
        type: 'shadow',
      },
      formatter(params: any) {
        let result = `${params?.[0]?.axisValue}月<br/>`;
        params.forEach((item: any) => {
          result += `${item.marker} ${item.seriesName}: ${item.value} 人<br/>`;
        });
        return result;
      },
      trigger: 'axis',
    },
    xAxis: {
      data: [7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7],
      name: '月份',
      nameLocation: 'end',
      nameTextStyle: {
        fontWeight: 'bold',
      },
      type: 'category',
    },
    yAxis: {
      name: '单位：人',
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
