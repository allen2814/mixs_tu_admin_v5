<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { useStoryListCacheStore } from '#/store/story-list-cache';
import { triggerTabTableReload } from '#/utils';

import Table from './table.vue';

const listCacheStore = useStoryListCacheStore();
const activeKey = ref<string>(listCacheStore.peek()?.activeTab ?? '1');
const tableRef = ref<null | TabTableExpose>(null);

async function handleTabChange(e) {
  activeKey.value = e;
  await triggerTabTableReload(tableRef);
}

const tabList = [
  {
    key: '1',
    tab: '兔U后台系统',
  },
  {
    key: '2',
    tab: '创作者',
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
      <Table ref="tableRef" :platform-type="activeKey" />
    </Card>
  </div>
</template>
