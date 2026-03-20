<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { DistributionUsedInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionUsedListApi } from '#/api';

import ExtraDrawer from './components/drawer.vue';
import ExtraModal from './components/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<DistributionUsedInfo> = {
  columns: columns(),
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        const res = await getDistributionUsedListApi(params);
        return res;
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

function init() {
  query();
}

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openDrawer = (row: DistributionUsedInfo) => {
  drawerApi.setData({
    row,
  });
  drawerApi.open();
};

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});
const openModel = (row: DistributionUsedInfo) => {
  modalApi.setData({
    reload: init,
    row,
  });
  modalApi.open();
};
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #action="{ row }">
        <Button
          key="list-distribution-used-modal"
          class="anticon"
          type="link"
          @click="openModel(row)"
          v-access:code="['distribution:spread:status']"
        >
          编辑
        </Button>
        <Button
          key="list-distribution-used-drawer"
          class="anticon"
          type="link"
          @click="openDrawer(row)"
          v-access:code="['distribution:backfill:index']"
        >
          查看回填
        </Button>
      </template>
    </Grid>
    <Drawer />
    <Modal />
  </Page>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
