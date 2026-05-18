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
    tab: '平台客服',
  },
  // {
  //   key: '2',
  //   tab: '销售',
  // },
];
</script>

<template>
  <div class="p-2">
    <Card
      :active-tab-key="activeKey"
      :tab-list="tabList"
      @tab-change="handleTabChange"
    >
      <KeepAlive>
        <component :is="Table" :key="activeKey" :platform-type="activeKey" />
      </KeepAlive>
    </Card>
  </div>
</template>
