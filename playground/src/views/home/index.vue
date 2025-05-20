<script setup lang="ts">
import { computed, onMounted, ref, watchEffect } from 'vue';

import { AnalysisOverview, WorkbenchProject } from '@vben/common-ui';

import { getHomeContinuousApi } from '#/api';
import { formatNumber8 } from '#/views/common/format';

import Bar from './components/bar.vue';
import BarMonth from './components/barMonth.vue';
import Chart from './components/echart.vue';
import Table from './components/table/index.vue';
import { Items, overviewItems } from './data';

const data = ref<any>({});
const displayItems = ref(structuredClone(Items));

const homeContinuousData = computed(() => {
  const { android, ios, svip_android, svip_ios } = data.value;
  return android + ios + svip_android + svip_ios;
});

watchEffect(() => {
  if (Object.keys(data.value).length > 0) {
    displayItems.value = displayItems.value.map((item: any) => {
      const newItem = { ...item };
      // 处理单个content
      if (item.key && data.value[item.key] !== undefined) {
        newItem.content = `${data.value[item.key]}${item.unit || ''}`;
      }

      // 处理arrayContent数组
      if (item.arrayContent?.length) {
        // 先处理非total的项
        newItem.arrayContent = item.arrayContent.map((arrItem: any) => {
          if (arrItem.key !== 'total') {
            let valueContent = '';
            if (data.value[arrItem.key] !== undefined) {
              valueContent = `${data.value[arrItem.key]}${arrItem.unit || ''}`;
            }
            return {
              ...arrItem,
              valueContent,
            };
          }
          return arrItem;
        });

        // 处理total项
        const totalItem = newItem.arrayContent.find(
          (arrItem: any) => arrItem.key === 'total',
        );
        if (totalItem) {
          // 使用forEach替代reduce以避免linter错误
          let sum = 0;
          newItem.arrayContent
            .filter((arrItem: any) => arrItem.key !== 'total')
            .forEach((curr: any) => {
              const value =
                typeof curr.valueContent === 'string' &&
                curr.valueContent.includes(totalItem.unit || '%')
                  ? Number.parseFloat(curr.valueContent)
                  : Number(curr.valueContent) || 0;
              sum += value;
            });
          totalItem.valueContent = `${sum}${totalItem.unit || ''}`;
        }
      }

      return newItem;
    });
  }
});

onMounted(async () => {
  const res = await getHomeContinuousApi();
  const { money, month_user } = res;

  // 处理money对象中的数据
  const processedMoney = Object.fromEntries(
    Object.entries(money).map(([key, value]) => [
      key,
      formatNumber8(value as unknown as string),
    ]),
  );

  // 处理month_user对象中的数据
  const processedMonthUser = Object.fromEntries(
    Object.entries(month_user).map(([key, value]) => [
      key,
      formatNumber8(value as unknown as string),
    ]),
  );

  const init = {
    ...processedMoney,
    ...processedMonthUser,
    android_add: 63,
    android_lose: month_user.android_lose,
    android_month_add: 56,
    ios_add: 27,
    ios_lose: month_user.ios_lose,
    ios_month_add: 56,
    // 保持这三个属性不变
    lost_rate: month_user.lost_rate,
    lost_rate: '23.3',
    rate: money.rate,
    rate: '98.3',
    svip_android_add: 18,
    svip_android_lose: month_user.svip_android_lose,
    svip_ios_add: 12,
    svip_ios_lose: month_user.svip_ios_lose,
    svip_lost_rate: month_user.svip_lost_rate,
    svip_lost_rate: '16.7',
  };

  data.value = init;
});
</script>

<template>
  <div class="p-2">
    <AnalysisOverview :items="overviewItems" class="mb-8" />
    <Card>
      <WorkbenchProject
        :items="displayItems"
        :title="`连续包月数据看板 ${homeContinuousData ? `(${homeContinuousData})` : ''}`"
      />
      <Chart />
      <BarMonth class="my-8 h-full w-full" />
      <Bar class="my-8 h-full w-full" />
      <Table class="h-full w-full" />
    </Card>
  </div>
</template>
