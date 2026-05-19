<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload, useDistributionTabs } from '#/utils';

import Table from './table.vue';

const { defaultActiveKey, tabList } = useDistributionTabs();
const activeKey = ref<string>(defaultActiveKey.value);
const tableRef = ref<null | TabTableExpose>(null);

async function handleTabChange(e) {
  activeKey.value = e;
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
      <Table ref="tableRef" :type="activeKey" />
    </Card>
  </div>
</template>
