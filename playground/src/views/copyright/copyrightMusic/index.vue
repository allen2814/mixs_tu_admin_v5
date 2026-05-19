<script setup lang="ts">
import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import TableItem from '../components/tableItem.vue';

const activeKey = ref('1');
const tableRef = ref<null | TabTableExpose>(null);

const tabList = [
  {
    key: '1',
    tab: '待填写',
  },
  {
    key: '2',
    tab: '临近到期(3个月)',
  },
  {
    key: '3',
    tab: '生效中',
    tooltip: '当前时间在版权时间段内，且填写的版权信息有效',
  },
  {
    key: '4',
    tab: '未生效',
    tooltip: '当前时间不在版权时间段内',
  },
  {
    key: '5',
    tab: '过期',
    tooltip: '版权信息已不可用',
  },
];

async function handleTabChange(e) {
  activeKey.value = e;
  await triggerTabTableReload(tableRef);
}
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <TableItem
        ref="tableRef"
        :active-key="activeKey"
        :column="[]"
        :type="3"
        get-url="/copyright/music/index"
        update-url="/copyright/music/update"
        :auth="['copyright:music:update']"
      />
    </Card>
  </div>
</template>
