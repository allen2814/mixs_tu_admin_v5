<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { API_VERSION_1, API_VERSION_2 } from '@vben/constants';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import Table from './tableItem.vue';

const activeKey = ref<string>(API_VERSION_1);
const tableRef = ref<null | TabTableExpose>(null);

async function handleTabChange(e) {
  activeKey.value = e;
  await triggerTabTableReload(tableRef);
}

const tabList = [
  {
    key: API_VERSION_1,
    tab: '管理后台',
  },
  {
    key: API_VERSION_2,
    tab: '数据后台',
  },
];
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <Table ref="tableRef" :belong="activeKey" />
    </Card>
  </div>
</template>
