<script setup lang="ts">
import { ref } from 'vue';

import { Button, Card } from 'ant-design-vue';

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

// const [Drawer, drawerApi] = useVbenDrawer({
//   connectedComponent: ExtraDrawer,
// });
// const openAudioDrawer = (type: string, item: AlbumInfo) => {
//   drawerApi.setData({
//     type,
//     ...item,
//   });
//   drawerApi.open();
// };
const openAlbumDrawer = (type: 'create' | 'edit') => {
  // eslint-disable-next-line no-console
  console.log(type);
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
        <Button type="primary" @click="openAlbumDrawer('create')">
          创建广播剧
        </Button>
      </template>
      <component :is="Table" :key="activeKey" :platform-type="activeKey" />
    </Card>
  </div>
</template>
