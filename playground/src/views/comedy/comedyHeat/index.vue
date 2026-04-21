<script setup lang="ts">
import {
  getComedyHeatChartApi,
  getComedyHeatListApi,
  getComedyHeatRankDetailApi,
  updateComedyHeatApi,
} from '#/api';
import HeatDetailTable from '#/views/common/heatDetail/HeatDetailTable.vue';

import { filterSchema } from './formData';
import { columns } from './tableData';

const fetchList = (params: Record<string, any>) => getComedyHeatListApi(params);
</script>

<template>
  <div class="p-2">
    <HeatDetailTable
      chart-id-key="anime_id"
      chart-row-field="anime_id"
      :chart-api="getComedyHeatChartApi"
      :columns="columns"
      :edit-auth-codes="['behavior:anime:rank:update']"
      :fetch-list="fetchList"
      :filter-schema="filterSchema"
      heat-value-suffix="none"
      :load-row-detail="getComedyHeatRankDetailApi"
      order-by-field="heat"
      row-id-key="anime_id"
      title-key="name"
      :update-heat="updateComedyHeatApi"
    />
  </div>
</template>
