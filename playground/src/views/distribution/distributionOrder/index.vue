<script setup lang="ts">
import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { useDistributionTabs } from '#/utils';

import Table from './table.vue';

const { defaultActiveKey, tabList } = useDistributionTabs();
const activeKey = ref<string>(defaultActiveKey.value);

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
        <component :is="Table" :key="activeKey" :type="activeKey" />
      </KeepAlive>
    </Card>
  </div>
</template>
