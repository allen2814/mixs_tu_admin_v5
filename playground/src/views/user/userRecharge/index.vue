<script setup lang="ts">
import type { CardTabListType } from 'ant-design-vue/es/card/Card';

import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import Table from './tableItem.vue';

const activeKey = ref<string>('0');
const tableRef = ref<null | TabTableExpose>(null);

async function handleTabChange(e) {
  activeKey.value = e;
  await triggerTabTableReload(tableRef);
}

const tabList = [
  {
    key: '0',
    tab: '普通充值',
  },
  {
    key: '1',
    tab: 'SVIP充值',
  },
] as CardTabListType[];
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <Table ref="tableRef" :active-key="activeKey" />
    </Card>
  </div>
</template>
