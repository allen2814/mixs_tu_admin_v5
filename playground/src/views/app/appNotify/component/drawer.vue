<script lang="ts" setup>
import type { AppNotifyInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { treeColumns } from '../tableData';

const data = ref<any>();

const gridOptions = ref<VxeGridProps<AppNotifyInfo>>({
  columns: treeColumns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async () => {
        return {
          pageInfo: {
            total: data.value?.row?.channels?.length,
          },
          items: data.value?.row?.channels,
        };
      },
    },
  },
  showHeader: true,
});

const [Grid] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<AppNotifyInfo>,
});

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    data.value.reload?.();
    drawerApi.close();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const init = drawerApi.getData<Record<string, any>>();
      data.value = init;
    }
  },
});
</script>
<template>
  <Drawer title="渠道" class="w-[75%]" destroy-on-close>
    <Page auto-content-height>
      <Grid />
    </Page>
  </Drawer>
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
