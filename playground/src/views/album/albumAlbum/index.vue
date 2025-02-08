<script setup lang="ts">
import type { AlbumInfo } from './typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card } from 'ant-design-vue';

import ExtraModal from './component/modal.vue';
import Table from './table.vue';

const activeKey = ref<string>('1');
function handleTabChange(e: string) {
  activeKey.value = e;
}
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

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumInfo) => {
  modalApi.setData({
    isUpdate,
    row,
  });
  modalApi.open();
};
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <template #extra>
        <Button type="primary" size="large" @click="openModal()">
          创建广播剧
        </Button>
      </template>
      <component :is="Table" :key="activeKey" :platform-type="activeKey" />
    </Card>
    <Modal />
  </div>
</template>
