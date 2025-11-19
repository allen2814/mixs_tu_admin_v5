<script setup lang="ts">
import { ref } from 'vue';

import { API_VERSION_1, API_VERSION_2 } from '@vben/constants';

import { Card } from 'ant-design-vue';

import Table from './tableItem.vue';

const activeKey = ref<string>(API_VERSION_1);

function handleTabChange(e: string) {
  activeKey.value = e;
}

const tabList = [
  {
    key: API_VERSION_1,
    tab: '管理后台',
  },
  {
    key: API_VERSION_2,
    tab: '数据后台',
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
        <component :is="Table" :key="activeKey" :belong="activeKey" />
      </KeepAlive>
    </Card>
  </div>
</template>
