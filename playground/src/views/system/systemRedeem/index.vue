<script setup lang="ts">
import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import TableItem from './component/tableItem.vue';

const key = ref('2');

const tabList = [
  {
    key: '2',
    tab: '实体卡',
  },
  {
    key: '1',
    tab: '虚拟卡',
  },
];

function onTabChange(value: string) {
  key.value = value;
}
</script>

<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="key" @tab-change="onTabChange">
      <KeepAlive>
        <component :is="TableItem" :key="key" :active-key="key" />
      </KeepAlive>
    </Card>
  </div>
</template>
