<script setup lang="ts">
import type { AppActivityInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAppActivityApi, getAppActivityListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const gridOptions: VxeGridProps<AppActivityInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAppActivityListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AppActivityInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteActivity = async (item: AppActivityInfo) => {
  const del = await deleteAppActivityApi({ ids: item?.id });
  if (del) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['featured:activity:save']"
          >
            创建活动位
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-app-activity-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['featured:activity:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteActivity(row)"
          >
            <Button
              key="list-app-activity-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['featured:activity:delete']"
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
