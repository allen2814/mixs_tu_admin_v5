<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import Table from './table.vue';

const activeKey = ref<string>('1');
const tableRef = ref<null | TabTableExpose>(null);

async function handleTabChange(key) {
  activeKey.value = key;
  await triggerTabTableReload(tableRef);
}

const tabList = [
  { key: '1', tab: '主题分类' },
  { key: '2', tab: '设定分类' },
  { key: '3', tab: '背景分类' },
];
</script>

<template>
  <div class="p-2">
    <Card
      :active-tab-key="activeKey"
      :tab-list="tabList"
      @tab-change="handleTabChange"
    >
      <Table ref="tableRef" :category-id="Number(activeKey)" />
    </Card>
  </div>
</template>
