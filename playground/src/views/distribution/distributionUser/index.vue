<script setup lang="ts">
import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import Table from './table.vue';

const activeKey = ref<string>('1');
const tableRef = ref<InstanceType<typeof Table> | null>(null);
function handleTabChange(e: string) {
  activeKey.value = e;
}
const tabList = [
  {
    key: '1',
    tab: '真实',
  },
  {
    key: '2',
    tab: '目标学员',
  },
  {
    key: '3',
    tab: '企业内部',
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
      <component
        :is="Table"
        :key="activeKey"
        :type="activeKey"
        ref="tableRef"
      />
    </Card>
  </div>
</template>
