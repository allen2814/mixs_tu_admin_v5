<script setup lang="ts">
import type { DistributionWithdrawInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionWithdrawListApi } from '#/api';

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

const gridOptions: VxeGridProps<DistributionWithdrawInfo> = {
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
        const res = await getDistributionWithdrawListApi(params);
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

const openModal = (row?: DistributionWithdrawInfo) => {
  modalApi.setData({
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

// 暴露 formApi 和 reload 方法给父组件
defineExpose({
  formApi: gridApi.formApi,
  reload: gridApi.reload,
});
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #action="{ row }">
        <Button
          type="link"
          class="anticon"
          :disabled="row.status === 1 || type === '3'"
          @click="openModal(row)"
        >
          {{ row.status === 1 ? '已打款' : '打款' }}
        </Button>
      </template>
    </Grid>
    <Modal />
  </Page>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
