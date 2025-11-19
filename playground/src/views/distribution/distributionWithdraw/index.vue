<script setup lang="ts">
import { ref } from 'vue';

import { useAccess } from '@vben/access';

import { Card } from 'ant-design-vue';

import Table from './table.vue';

const activeKey = ref<string>('1');

function handleTabChange(e: string) {
  activeKey.value = e;
}

const { hasAccessByCodes } = useAccess();
const hasAccess = hasAccessByCodes(['distribution:withdraw:payself']);
const tabList = [
  {
    key: '1',
    tab: '真实',
  },
  {
    key: '2',
    tab: '目标学员',
  },
  {
    disabled: !hasAccess,
    key: '3',
    tab: '企业内部',
  },
].filter((item) => !item.disabled);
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
