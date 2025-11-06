<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { FlashSaleActivityInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteFlashSaleActivityApi, getFlashSaleActivityListApi } from '#/api';

import ActivityModal from './component/modal.vue';
import ProductDrawer from './component/productDrawer.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<FlashSaleActivityInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params: any = {
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        return await getFlashSaleActivityListApi(params);
      },
    },
  },
};

const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [ActivityModalComponent, activityModalApi] = useVbenModal({
  connectedComponent: ActivityModal,
});

const openActivityModal = (isUpdate?: boolean, row?: FlashSaleActivityInfo) => {
  activityModalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  activityModalApi.open();
};

const [ProductDrawerComponent, productDrawerApi] = useVbenDrawer({
  connectedComponent: ProductDrawer,
});

const openProductDrawer = (row: FlashSaleActivityInfo) => {
  productDrawerApi.setData({
    flash_sale_id: row.id,
    reload: query,
    row,
  });
  productDrawerApi.open();
};

const deleteActivity = async (item: FlashSaleActivityInfo) => {
  const del = await deleteFlashSaleActivityApi({ ids: item?.id });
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
            @click="openActivityModal()"
            v-access:code="['activity:sale:save']"
          >
            新建活动
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-activity-update"
            class="anticon"
            type="link"
            @click="openActivityModal(true, row)"
            v-access:code="['activity:sale:update']"
          >
            活动编辑
          </Button>
          <Button
            key="list-activity-product"
            class="anticon"
            type="link"
            @click="openProductDrawer(row)"
            v-access:code="['activity:sale:album']"
          >
            商品管理
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteActivity(row)"
            v-access:code="['activity:sale:delete']"
          >
            <Button
              key="list-activity-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['activity:sale:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <ActivityModalComponent />
    <ProductDrawerComponent />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
