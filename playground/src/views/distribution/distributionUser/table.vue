<script setup lang="ts">
import type { DistributionUserInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionUserListApi } from '#/api';

import EditModal from './components/editModal.vue';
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
          type,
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

const [EditModalComponent, editModalApi] = useVbenModal({
  connectedComponent: EditModal,
});

const openModal = (row?: DistributionUserInfo) => {
  modalApi.setData({
    reload: query,
    row,
  });
  modalApi.open();
};

const openEditModal = (row?: DistributionUserInfo) => {
  editModalApi.setData({
    reload: query,
    row,
  });
  editModalApi.open();
};
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #info="{ row }">
        <Button type="link" @click="openModal(row)"> 查看 </Button>
      </template>
      <template #action="{ row }">
        <Button
          type="link"
          @click="openEditModal(row)"
          v-access:code="['distribution:user:update']"
        >
          编辑
        </Button>
      </template>
    </Grid>
    <Modal />
    <EditModalComponent />
  </Page>
</template>
