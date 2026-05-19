<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import TableItem from './tableItem.vue';

const activeKey = ref<string>('custom');
const tableRef = ref<null | TabTableExpose>(null);

const tabList = [
  {
    key: 'custom',
    tab: '剧集任务',
  },
  {
    key: 'system',
    tab: '系统任务',
  },
];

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
      <TableItem :key="activeKey" ref="tableRef" :active-key="activeKey" />
    </Card>
  </div>
</template>
