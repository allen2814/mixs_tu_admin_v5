<script setup lang="ts">
import type { DistributionOrderInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionOrderListApi } from '#/api';

import ExtraDrawer from './components/drawer.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  fieldMappingTime: [['income_date', ['start_time', 'end_time'], 'YYYY-MM-DD']],
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<DistributionOrderInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        const res = await getDistributionOrderListApi(params);
        return res;
      },
    },
    sort: true,
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openModal = (row?: DistributionOrderInfo) => {
  drawerApi.setData({
    reload: query,
    row,
  });
  drawerApi.open();
};
</script>

<template>
  <div class="p-2">
    <Grid>
      <template #action="{ row }">
        <Button type="link" class="anticon" @click="openModal(row)">
          查看
        </Button>
      </template>
    </Grid>
    <Drawer />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
