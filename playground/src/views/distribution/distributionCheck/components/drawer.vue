<script lang="ts" setup>
import type { DistributionCheckInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionOrderDrawerApi } from '#/api';

import { orderColumns } from '../tableData';

const data = ref<any>();
const sumTotalRef = ref(0);
const gridOptions: VxeGridProps<DistributionCheckInfo> = {
  columns: orderColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getDistributionOrderDrawerApi({
          income_date: data.value.row.income_date || '',
          page: page.currentPage,
          pageSize: page.pageSize,
          user_id: String(data.value.row.user_id),
        });
        sumTotalRef.value = res.sumTotal;
        return res;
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
const sumTotal = computed(() => {
  if (!sumTotalRef.value) {
    return '';
  }
  return Number((sumTotalRef.value / 100).toFixed(2));
});
</script>

<template>
  <Drawer title="订单列表" class="w-[60%]" destroy-on-close>
    <Grid>
      <template #toolbar-tools>
        <Tag class="text-xl" color="#f50">
          合计金额:
          <span class="text-2xl">{{ sumTotal }}</span>
          元
        </Tag>
      </template>
    </Grid>
  </Drawer>
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
