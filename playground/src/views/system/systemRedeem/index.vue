<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import TableItem from './component/tableItem.vue';

const key = ref('2');
const tableRef = ref<null | TabTableExpose>(null);

const tabList = [
  {
    key: '2',
    tab: '实体卡',
  },
  {
    key: '1',
    tab: '虚拟卡',
  },
];

async function onTabChange(value) {
  key.value = value;
  await triggerTabTableReload(tableRef);
}
</script>

<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="key" @tab-change="onTabChange">
      <TableItem ref="tableRef" :active-key="key" />
    </Card>
  </div>
</template>
