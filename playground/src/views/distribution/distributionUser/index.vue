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
    tab: '推广达人',
  },
  {
    key: '2',
    tab: '培训学员',
  },
  {
    key: '3',
    tab: '往期学员',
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
      <Table ref="tableRef" :type="activeKey" />
    </Card>
  </div>
</template>
