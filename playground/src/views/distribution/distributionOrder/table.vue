<script setup lang="ts">
import type { DistributionOrderInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionOrderListApi } from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';

import ExtraDrawer from './components/drawer.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const props = defineProps<{
  type: string;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  fieldMappingTime: [['income_date', ['start_time', 'end_time'], 'YYYY-MM-DD']],
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<DistributionOrderInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
          type: props.type,
        };
        const res = await getDistributionOrderListApi(params);
        return res;
      },
    },
    sort: true,
  },
};
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openModal = (row?: DistributionOrderInfo) => {
  drawerApi.setData({
    reload: gridApi.query,
    row,
  });
  drawerApi.open();
};

const reloadOnTabChange = createTabTableReload(gridApi);
useActivatedReload(gridApi);

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #action="{ row }">
        <Button type="link" class="anticon" @click="openModal(row)">
          查看
        </Button>
      </template>
    </Grid>
    <Drawer />
  </Page>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
