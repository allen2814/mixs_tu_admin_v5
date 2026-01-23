<script setup lang="ts">
import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import Table from './table.vue';

const activeKey = ref<string>('1');

const tabList = [
  {
    key: '1',
    tab: 'Android',
  },
  {
    key: '2',
    tab: 'IOS',
  },
];

function handleTabChange(key: string) {
  activeKey.value = key;
}
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <KeepAlive>
        <component :is="Table" :key="activeKey" :app-type="Number(activeKey)" />
      </KeepAlive>
    </Card>
  </div>
</template>
