<script setup lang="ts">
import type { DistributionUserInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionUserListApi } from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';

import CreateOrderModal from './components/createOrderModal.vue';
import ExtraDrawer from './components/drawer.vue';
import EditModal from './components/editModal.vue';
import ExtraModal from './components/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const props = defineProps<{
  type: string;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<DistributionUserInfo> = {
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
        const res = await getDistributionUserListApi(params);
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

const [EditModalComponent, editModalApi] = useVbenModal({
  connectedComponent: EditModal,
});

const [CreateOrderModalComponent, createOrderModalApi] = useVbenModal({
  connectedComponent: CreateOrderModal,
});

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openModal = (row?: DistributionUserInfo) => {
  modalApi.setData({
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const openEditModal = (row?: DistributionUserInfo) => {
  editModalApi.setData({
    reload: gridApi.query,
    row,
  });
  editModalApi.open();
};

const openCreateOrderModal = (row?: DistributionUserInfo) => {
  createOrderModalApi.setData({
    reload: gridApi.query,
    row,
    type: props.type,
  });
  createOrderModalApi.open();
};

const openDrawer = (row?: DistributionUserInfo) => {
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

const isShowCreateOrderButton = computed(() => {
  return ['2', '3'].includes(props.type);
});
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #info="{ row }">
        <Button type="link" @click="openModal(row)"> 查看 </Button>
      </template>
      <template #action="{ row }">
        <Button
          v-if="isShowCreateOrderButton"
          type="link"
          @click="openCreateOrderModal(row)"
          v-access:code="['distribution:order:save']"
        >
          创建订单
        </Button>
        <Button
          type="link"
          @click="openEditModal(row)"
          v-access:code="['distribution:user:update']"
        >
          编辑
        </Button>
        <Button type="link" @click="openDrawer(row)"> 查看订单 </Button>
      </template>
    </Grid>
    <Modal />
    <EditModalComponent />
    <CreateOrderModalComponent />
    <Drawer />
  </Page>
</template>
