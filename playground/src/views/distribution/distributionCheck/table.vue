<script setup lang="ts">
import type { DistributionCheckInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionCheckListApi } from '#/api';
import { useActivatedReload } from '#/utils';

import ExtraDrawer from './components/drawer.vue';
import ExtraModal from './components/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { type } = defineProps<{
  type: string;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<DistributionCheckInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
          type,
        };
        const res = await getDistributionCheckListApi(params);
        return res;
      },
    },
    sort: true,
  },
};
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openModal = (row?: DistributionCheckInfo) => {
  modalApi.setData({
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const openDrawer = (row?: DistributionCheckInfo) => {
  drawerApi.setData({
    reload: gridApi.query,
    row,
  });
  drawerApi.open();
};

// 组件激活时（keep-alive 切换回来时）重新请求数据
useActivatedReload(gridApi);
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #action="{ row }">
        <Button type="link" class="anticon" @click="openDrawer(row)">
          订单查看
        </Button>
        <Button
          type="link"
          class="anticon"
          :disabled="row.reconciliation_status !== 0"
          @click="openModal(row)"
          v-hasAccess="['distribution:withdrawCheck:check']"
        >
          {{ row.reconciliation_status === 0 ? '审核' : '已审核' }}
        </Button>
      </template>
    </Grid>
    <Modal />
    <Drawer />
  </Page>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
