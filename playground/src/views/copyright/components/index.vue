<script setup lang="ts">
import type { CopyrightProps } from './typings';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import TableItem from './tableItem.vue';

const props = defineProps<CopyrightProps>();

const platformType = ref('1');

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

function handleTabChange(e: string) {
  platformType.value = e;
}
</script>
<template>
  <Card
    :tab-list="tabList"
    :active-tab-key="platformType"
    @tab-change="handleTabChange"
    class="custom-card"
  >
    <KeepAlive>
      <component
        :is="TableItem"
        v-bind="props"
        :platform-type="platformType"
        :key="platformType"
      />
    </KeepAlive>
  </Card>
  <Modal />
</template>

<style scoped>
.custom-card :deep(.ant-card-head-title),
.custom-card :deep(.ant-tabs-tab) {
  font-size: 14px;
}
</style>
