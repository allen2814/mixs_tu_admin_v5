<script lang="ts" setup>
import type { FlashSaleActivityInfo, FlashSaleProductInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteFlashSaleProductApi, getFlashSaleProductListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';

import ProductModal from './productModal.vue';
import { productColumns } from './productTableData';

const data = ref<{
  reload?: () => void;
  row?: FlashSaleActivityInfo;
}>({});

const productCount = ref(0);

const gridOptions = ref<VxeGridProps<FlashSaleProductInfo>>({
  columns: productColumns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        if (!data.value.row?.id) {
          productCount.value = 0;
          return {
            pageInfo: { total: 0 },
            items: [],
          };
        }
        const result = (await getFlashSaleProductListApi({
          flash_sale_id: data.value.row.id,
          page: page.currentPage,
          pageSize: page.pageSize,
        })) as any;
        productCount.value = result?.pageInfo?.total || 0;
        return result;
      },
    },
  },
  showHeader: true,
});

const [Grid, { query }] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<FlashSaleProductInfo>,
});

const [ProductModalComponent, productModalApi] = useVbenModal({
  connectedComponent: ProductModal,
});

const openProductModal = (isUpdate?: boolean, row?: FlashSaleProductInfo) => {
  productModalApi.setData({
    flash_sale_id: data.value?.row?.id,
    isUpdate,
    reload: async () => {
      await query();
    },
    row,
  });
  productModalApi.open();
};

const deleteProduct = async (item: FlashSaleProductInfo) => {
  const del = await deleteFlashSaleProductApi({ ids: item?.id });
  if (del) {
    message.success('删除成功');
    await query();
  } else {
    message.warning({
      content: '删除失败',
    });
  }
};

const canAddProduct = computed(() => {
  return productCount.value < 6;
});

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    // 检查商品数量
    if (productCount.value < 6) {
      message.error('同一个活动需要配置6个商品');
      return;
    }
    data.value.reload?.();
    drawerApi.close();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const init = drawerApi.getData<Record<string, any>>();
      data.value = init;
      // 打开抽屉时查询商品列表以更新商品数量
      query();
    }
  },
});
</script>
<template>
  <Drawer destroy-on-close title="商品管理" class="w-1/2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            :disabled="!canAddProduct"
            type="primary"
            @click="openProductModal()"
            v-access:code="['activity:sale:album']"
          >
            新增
          </Button>
        </template>
        <template #edit_sort="{ row }">
          <EditableSort
            :access-code="[]"
            :id="row.id"
            path="/flashsale/product/update"
            field="sort"
            :query="query"
            :row="row"
          />
        </template>
        <template #action="{ row }">
          <Button
            key="list-product-update"
            class="anticon"
            type="link"
            @click="openProductModal(true, row)"
            v-access:code="['activity:sale:album']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteProduct(row)"
            v-access:code="['activity:sale:album']"
          >
            <Button
              key="list-product-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['activity:sale:album']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <ProductModalComponent />
  </Drawer>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
