<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, reactive, ref } from 'vue';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

import { getAppPaymentChartApi } from '#/api';

const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);
const chartData = reactive<{
  countData: number[];
  xAxisData: number[];
  yAxisData: number[];
}>({
  countData: [],
  xAxisData: [],
  yAxisData: [],
});

const fetchData = async () => {
  const response = await getAppPaymentChartApi();
  chartData.yAxisData = Array.from(
    { length: response?.length },
    (_, i) => i + 1,
  );
  chartData.xAxisData = response.map((item: { rate: number }) =>
    Number(item.rate * 100).toFixed(0),
  );
  chartData.countData = response.map((item: { count: number }) => item.count);
};

onMounted(async () => {
  await fetchData();
  renderChart();
});

const refreshChart = async () => {
  try {
    await fetchData();
    renderChart();
  } catch (error) {
    console.error('刷新图表数据失败:', error);
  }
};

const renderChart = () => {
  renderEcharts({
    grid: {
      bottom: '3%',
      containLabel: true,
      height: 'auto',
      left: '3%',
      right: '10%',
    },
    series: [
      {
        data: chartData.xAxisData,
        label: {
          formatter: '{c}%',
          position: 'right',
          show: true,
        },
        type: 'bar',
      },
    ],
    title: {
      text: '总览',
    },
    toolbox: {
      feature: {
        dataView: { readOnly: false, show: true },
        magicType: { show: true, type: ['line', 'bar'] },
        myTool: {
          icon: 'path://M3.8,33.4 M47,18.9h9.8V8.7 M56.3,20.1 C52.1,9,40.5,0.6,26.8,2.1C12.6,3.7,1.6,16.2,2.1,30.6 M13,41.1H3.1v10.2 M3.7,39.9c4.2,11.1,15.8,19.5,29.5,18 c14.2-1.6,25.2-14.1,24.7-28.5',
          onclick() {
            refreshChart();
          },
          show: true,
          title: '刷新数据',
        },
        saveAsImage: { show: true },
      },
      show: true,
    },
    tooltip: {
      axisPointer: {
        type: 'shadow',
      },
      formatter(params) {
        const index = params[0].dataIndex;
        return `数量: ${chartData.countData[index]}<br/>比率: ${chartData.xAxisData[index]}%`;
      },
      trigger: 'axis',
    },
    xAxis: {
      axisLabel: {
        formatter: '{value}%',
      },
      boundaryGap: [0, 0.01],
      interval: 10,
      max: 100,
      min: 0,
      type: 'value',
    },
    yAxis: {
      axisLabel: {
        interval: 0,
      },
      data: chartData.yAxisData,
      inverse: true,
      type: 'category',
    },
  });
};
defineExpose({
  refreshChart,
});
</script>

<template>
  <div style="width: 100%; height: 100%">
    <EchartsUI ref="chartRef" height="100%" />
  </div>
</template>
