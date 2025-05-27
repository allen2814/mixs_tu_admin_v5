<script lang="ts" setup>
import type { DistributionOrderInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionOrderDrawerApi } from '#/api';

import { orderColumns } from '../tableData';

const data = ref<any>();
const gridOptions: VxeGridProps<DistributionOrderInfo> = {
  columns: orderColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getDistributionOrderDrawerApi({
          income_date: data.value.row.income_date,
          page: page.currentPage,
          pageSize: page.pageSize,
          user_id: data.value.row.user_id,
        });
      },
    },
  },
};

const [Grid] = useVbenVxeGrid({ gridOptions });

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
      data.value = drawerApi.getData<Record<string, any>>();
    }
  },
});
</script>
<template>
  <Drawer title="订单列表" class="w-[60%]" destroy-on-close>
    <div>
      <Grid />
    </div>
  </Drawer>
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
