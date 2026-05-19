<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import Table from './table.vue';

const activeKey = ref<string>('1');
const tableRef = ref<null | TabTableExpose>(null);

async function handleTabChange(e) {
  activeKey.value = e;
  await triggerTabTableReload(tableRef);
}

const tabList = [
  {
    key: '1',
    tab: '平台客服',
  },
  // {
  //   key: '2',
  //   tab: '销售',
  // },
];
</script>

<template>
  <div class="p-2">
    <Card
      :active-tab-key="activeKey"
      :tab-list="tabList"
      @tab-change="handleTabChange"
    >
      <Table ref="tableRef" :platform-type="activeKey" />
    </Card>
  </div>
</template>
