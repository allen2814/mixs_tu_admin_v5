<script setup lang="ts">
import type { CopyrightProps } from './typings';

import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import TableItem from './tableItem.vue';

const props = defineProps<CopyrightProps>();

const platformType = ref('1');
const tableRef = ref<null | TabTableExpose>(null);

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

async function handleTabChange(e: string) {
  platformType.value = e;
  await triggerTabTableReload(tableRef);
}

const reloadOnTabChange = async () => triggerTabTableReload(tableRef);

defineExpose({ reloadOnTabChange });
</script>
<template>
  <Card
    :tab-list="tabList"
    :active-tab-key="platformType"
    @tab-change="handleTabChange"
    class="custom-card"
  >
    <TableItem ref="tableRef" v-bind="props" :platform-type="platformType" />
  </Card>
</template>

<style scoped>
.custom-card :deep(.ant-card-head-title),
.custom-card :deep(.ant-tabs-tab) {
  font-size: 14px;
}
</style>
