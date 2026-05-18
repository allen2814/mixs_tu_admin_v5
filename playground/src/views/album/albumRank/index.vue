<script setup lang="ts">
import { computed, ref } from 'vue';

import { Card } from 'ant-design-vue';

import Table from './table.vue';
import { itemLists } from './tableData';

const activeKey = ref<string>('album');
const tableRef = ref<InstanceType<typeof Table> | null>(null);
function handleTabChange(e: string) {
  activeKey.value = e;
}

const find = computed(() => {
  return itemLists.find((item) => item.key === activeKey.value);
});
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="itemLists"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <KeepAlive>
        <component :is="Table" :key="activeKey" ref="tableRef" :item="find" />
      </KeepAlive>
    </Card>
    <Modal />
  </div>
</template>
