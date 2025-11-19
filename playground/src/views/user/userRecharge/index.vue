<script setup lang="ts">
import type { CardTabListType } from 'ant-design-vue/es/card/Card';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import Table from './tableItem.vue';

const activeKey = ref<string>('0');

function handleTabChange(e: string) {
  activeKey.value = e;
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
      <KeepAlive>
        <component :is="Table" :key="activeKey" :active-key="activeKey" />
      </KeepAlive>
    </Card>
  </div>
</template>
