<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { TrainingTakeorderInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getTrainingTakeorderListApi } from '#/api';

import ExtraDrawerSound from './component/drawerSound.vue';
import ExtraDrawer from './component/drawerTags.vue';
import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<TrainingTakeorderInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getTrainingTakeorderListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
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
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (row?: TrainingTakeorderInfo, isUpdate?: boolean) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});
const openDrawer = (row: TrainingTakeorderInfo) => {
  drawerApi.setData({
    reload: query,
    row,
  });
  drawerApi.open();
};

const [DrawerSound, drawerApiSound] = useVbenDrawer({
  connectedComponent: ExtraDrawerSound,
});
const openDrawerSound = (row: TrainingTakeorderInfo) => {
  drawerApiSound.setData({
    reload: query,
    row,
  });
  drawerApiSound.open();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal(undefined, false)"
            v-access:code="['training:takeorder:save']"
          >
            创建接单
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-training-takeorder-refresh"
            class="anticon"
            type="link"
            @click="openModal(row, true)"
          >
            编辑
          </Button>
          <Button
            key="list-training-takeorder-refresh"
            class="anticon"
            type="link"
            @click="openDrawer(row)"
          >
            标签管理
          </Button>
          <Button
            key="list-training-takeorder-refresh"
            class="anticon"
            type="link"
            @click="openDrawerSound(row)"
          >
            配音音频列表
          </Button>
        </template>
      </Grid>
    </Page>
    <Modal />
    <Drawer />
    <DrawerSound />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
