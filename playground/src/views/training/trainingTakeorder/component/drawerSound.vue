<script lang="ts" setup>
import type { TrainingTakeorderInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getTrainingAudioListApi } from '#/api';

import { soundColumns } from '../tableData';

const data = ref<any>();

const gridOptions = ref<VxeGridProps<TrainingTakeorderInfo>>({
  columns: soundColumns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async () => {
        const res = await getTrainingAudioListApi({
          audio_order_id: data.value?.row?.id,
        });
        return {
          pageInfo: {
            total: res?.total,
          },
          items: res.list,
        };
      },
    },
  },
  showHeader: true,
});

const [Grid] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<TrainingTakeorderInfo>,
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
  <Drawer title="音频" class="w-[60%]" destroy-on-close>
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
