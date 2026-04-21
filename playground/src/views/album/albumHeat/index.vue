<script setup lang="ts">
import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import {
  getAlbumHeatChartApi,
  getAlbumHeatListApi,
  updateAlbumHeatApi,
} from '#/api';
import HeatDetailTable from '#/views/common/heatDetail/HeatDetailTable.vue';

import { filterSchema } from './formData';
import { columns } from './tableData';

const activeKey = ref<string>('1');

function handleTabChange(e: string) {
  activeKey.value = e;
}

const tabList = [
  {
    key: '1',
    tab: '商剧',
  },
  {
    key: '0',
    tab: '免费剧',
  },
];

const fetchList = (params: Record<string, any>) => getAlbumHeatListApi(params);
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <KeepAlive>
        <HeatDetailTable
          :key="activeKey"
          chart-id-key="album_id"
          :chart-api="getAlbumHeatChartApi"
          :columns="columns"
          :edit-auth-codes="['rank:album:update']"
          :fetch-list="fetchList"
          :filter-schema="filterSchema"
          :is-commercial="activeKey"
          row-id-key="album_id"
          title-key="album_name"
          :update-heat="updateAlbumHeatApi"
        />
      </KeepAlive>
    </Card>
  </div>
</template>
