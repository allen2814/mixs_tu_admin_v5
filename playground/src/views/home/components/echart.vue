<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref } from 'vue';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

import { getHomeContinuousEchartsApi } from '#/api';
import { formatNumber8 } from '#/views/common/format';

const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

// 创建渲染图表的函数
const initChart = async () => {
  const res = await getHomeContinuousEchartsApi();
  await renderEcharts({
    dataZoom: [
      {
        end: 75,
        start: 25,
      },
    ],
    grid: {
      left: '3%',
      right: '3%',
    },
    legend: {
      data: ['当日预计流水', '当日实际流水', '当日总流水', '当日总毛利'],
    },
    series: [
      {
        data: res.estimate?.map((item: any) => formatNumber8(item)),
        name: '当日预计流水',
        smooth: true,
        type: 'line',
      },
      {
        data: res.vip?.map((item: any) => formatNumber8(item)),
        name: '当日实际流水',
        smooth: true,
        type: 'line',
      },
      {
        data: res.actual?.map((item: any) => formatNumber8(item)),
        name: '当日总流水',
        smooth: true,
        type: 'line',
      },
      {
        data: res.earnings?.map((item: any) => formatNumber8(item)),
        name: '当日总毛利',
        smooth: true,
        type: 'line',
      },
    ],
    title: {
      text: '连续包月数据',
    },
    tooltip: {
      trigger: 'axis',
      valueFormatter: (value) => {
        if (Array.isArray(value)) {
          return value.map((v) => `${v}`).join(', ');
        }
        return `${value ?? ''}`;
      },
    },
    xAxis: {
      axisTick: {
        show: false,
      },
      boundaryGap: false,
      data: res.dateArr,
      splitLine: {
        lineStyle: {
          color: 'rgba(226,226,226,0.5)',
          type: 'solid',
          width: 1,
        },
        show: true,
      },
      type: 'category',
    },
    yAxis: [
      {
        axisTick: {
          show: false,
        },
        splitArea: {
          areaStyle: {
            color: ['rgba(255,255,255,0.2)', 'rgba(226,226,226,0.2)'],
          },
          show: true,
        },
        splitNumber: 4,
        type: 'value',
      },
    ],
  });
};

onMounted(async () => {
  await initChart();
});
</script>

<template>
  <div style="width: 100%; height: 100%" class="mt-5">
    <EchartsUI ref="chartRef" height="500px" />
  </div>
</template>
