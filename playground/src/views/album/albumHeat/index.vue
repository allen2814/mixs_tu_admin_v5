<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import {
  getAlbumHeatChartApi,
  getAlbumHeatListApi,
  updateAlbumHeatApi,
} from '#/api';
import { triggerTabTableReload } from '#/utils';
import HeatDetailTable from '#/views/common/heatDetail/HeatDetailTable.vue';

import { filterSchema } from './formData';
import { columns } from './tableData';

const activeKey = ref<string>('1');
const tableRef = ref<null | TabTableExpose>(null);

async function handleTabChange(e) {
  activeKey.value = e;
  await triggerTabTableReload(tableRef);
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
      <HeatDetailTable
        ref="tableRef"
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
    </Card>
  </div>
</template>
