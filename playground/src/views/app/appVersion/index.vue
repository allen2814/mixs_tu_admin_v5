<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import Table from './table.vue';

const activeKey = ref<string>('1');
const tableRef = ref<null | TabTableExpose>(null);

const tabList = [
  {
    key: '1',
    tab: 'Android',
  },
  {
    key: '2',
    tab: 'IOS',
  },
];

async function handleTabChange(key) {
  activeKey.value = key;
  await triggerTabTableReload(tableRef);
}
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <Table :key="activeKey" ref="tableRef" :app-type="Number(activeKey)" />
    </Card>
  </div>
</template>
