<script setup lang="ts">
import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import Table from './table.vue';

const activeKey = ref<string>('1');

function handleTabChange(key: string) {
  activeKey.value = key;
}

const tabList = [
  { key: '1', tab: '主题分类' },
  { key: '2', tab: '设定分类' },
  { key: '3', tab: '背景分类' },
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
        <Table :key="activeKey" :category-id="Number(activeKey)" />
      </KeepAlive>
    </Card>
  </div>
</template>
