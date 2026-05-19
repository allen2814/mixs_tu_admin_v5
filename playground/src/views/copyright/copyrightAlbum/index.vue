<script setup lang="ts">
import type { CardTabListType } from 'ant-design-vue/es/card/Card';

import type { TabTableExpose } from '#/utils';

import { ref } from 'vue';

import { Card, Tooltip } from 'ant-design-vue';

import { triggerTabTableReload } from '#/utils';

import TableItem from '../components/index.vue';
import { columns } from './tableData';

interface CardItem extends CardTabListType {
  tooltip?: string;
}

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
      :body-style="{ padding: 0 }"
      @tab-change="handleTabChange"
    >
      <template #customTab="{ tab, tooltip }: CardItem">
        <Tooltip :title="tooltip">
          {{ tab }}
        </Tooltip>
      </template>
      <TableItem
        ref="tableRef"
        :active-key="activeKey"
        :column="columns"
        :type="1"
        get-url="/copyright/album/index"
        update-url="/copyright/album/update"
        create-url="/copyright/album/save"
        :auth="[
          ['copyright:album:update'],
          ['copyright:album:save'],
          ['copyright:album:update:user'],
        ]"
      />
    </Card>
  </div>
</template>
