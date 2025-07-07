<script setup lang="ts">
import type { DistributionUserInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionUserListApi } from '#/api';

import ExtraModal from './components/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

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
        };
        const res = await getDistributionUserListApi(params);
        return res;
      },
    },
    sort: true,
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (row?: DistributionUserInfo) => {
  modalApi.setData({
    reload: query,
    row,
  });
  modalApi.open();
};
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #info="{ row }">
        <Button type="link" @click="openModal(row)"> 查看 </Button>
      </template>
    </Grid>
    <Modal />
    <ModalBank />
  </Page>
</template>
