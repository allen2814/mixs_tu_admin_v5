<script setup lang="ts">
import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import Table from './table.vue';

const activeKey = ref<string>('1');

function handleTabChange(e: string) {
  activeKey.value = e;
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
      <KeepAlive>
        <component :is="Table" :key="activeKey" :type="activeKey" />
      </KeepAlive>
    </Card>
  </div>
</template>
