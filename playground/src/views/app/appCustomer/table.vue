<script setup lang="ts">
import type { AppCustomerInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAppCustomerApi, getAppCustomerListApi } from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';

import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const props = defineProps<{
  platformType: string;
}>();

const gridOptions: VxeGridProps<AppCustomerInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAppCustomerListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          type: Number(props.platformType),
        });
      },
    },
  },
};
const [Grid, gridApi] = useVbenVxeGrid({ gridOptions });

const reloadOnTabChange = createTabTableReload(gridApi);
useActivatedReload(gridApi);

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AppCustomerInfo) => {
  modalApi.setData({
    defaultKefuType: Number(props.platformType),
    isUpdate,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const deleteCustomer = async (item: AppCustomerInfo) => {
  const del = await deleteAppCustomerApi({ ids: item?.id });
  if (del) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  gridApi.query();
};

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <div>
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            v-access:code="['app:kefu:save']"
            @click="openModal()"
          >
            新增客服
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-app-customer-update"
            class="anticon"
            type="link"
            v-access:code="['app:kefu:update']"
            @click="openModal(true, row)"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteCustomer(row)"
          >
            <Button
              key="list-app-customer-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['app:kefu:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
