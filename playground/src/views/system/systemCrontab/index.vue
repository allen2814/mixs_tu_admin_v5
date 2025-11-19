<script setup lang="ts">
import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import TableItem from './tableItem.vue';

const activeKey = ref<string>('custom');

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

function handleTabChange(e: string) {
  activeKey.value = e;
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
        <component :is="TableItem" :key="activeKey" :active-key="activeKey" />
      </KeepAlive>
    </Card>
  </div>
</template>
