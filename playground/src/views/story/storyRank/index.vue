<script setup lang="ts">
import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card } from 'ant-design-vue';

import ExtraModal from './component/modal.vue';
import Table from './table.vue';
import { itemLists } from './tableData';

const activeKey = ref<string>('story');
const tableRef = ref<InstanceType<typeof Table> | null>(null);
function handleTabChange(e: string) {
  activeKey.value = e;
}

const find = computed(() => {
  return itemLists.find((item) => item.key === activeKey.value);
});

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const reload = () => {
  if (tableRef.value) {
    tableRef.value.reload();
  }
};
const openModal = (isUpdate?: boolean) => {
  modalApi.setData({
    isUpdate,
    item: find.value,
    reload,
  });
  modalApi.open();
};
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="itemLists"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['rec:search:save']"
        >
          创建
        </Button>
      </template>
      <KeepAlive>
        <component :is="Table" :key="activeKey" ref="tableRef" :item="find" />
      </KeepAlive>
    </Card>
    <Modal />
  </div>
</template>
