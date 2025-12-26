<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { NewYearOrderInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getNewYearOrderListApi } from '#/api';

import DescModal from './component/descModal.vue';
import RefundModal from './component/refundModal.vue';
import ShipModal from './component/shipModal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<NewYearOrderInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params: any = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        const result = (await getNewYearOrderListApi(params)) as any;
        return result;
      },
    },
  },
};

const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [ShipModalComponent, shipModalApi] = useVbenModal({
  connectedComponent: ShipModal,
});

const openShipModal = (row: NewYearOrderInfo) => {
  shipModalApi.setData({
    reload: query,
    row,
  });
  shipModalApi.open();
};

const [RefundModalComponent, refundModalApi] = useVbenModal({
  connectedComponent: RefundModal,
});

const openRefundModal = (row: NewYearOrderInfo) => {
  refundModalApi.setData({
    reload: query,
    row,
  });
  refundModalApi.open();
};

const [DescModalComponent, descModalApi] = useVbenModal({
  connectedComponent: DescModal,
});

const openDescModal = (row: NewYearOrderInfo) => {
  descModalApi.setData({
    reload: query,
    row,
  });
  descModalApi.open();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-order-ship"
            class="anticon"
            :disabled="row.status !== 1"
            type="link"
            @click="openShipModal(row)"
            v-access:code="['activity:order:update']"
          >
            发货
          </Button>
          <Button
            key="list-order-refund"
            class="anticon"
            :disabled="row.status === 0"
            type="link"
            @click="openRefundModal(row)"
            v-access:code="['activity:order:update']"
          >
            {{ row.status === 3 ? '撤销退款' : '退款' }}
          </Button>
          <Button
            key="list-order-note"
            class="anticon"
            type="link"
            @click="openDescModal(row)"
            v-access:code="['activity:order:update']"
          >
            备注
          </Button>
        </template>
      </Grid>
    </Page>
    <ShipModalComponent />
    <RefundModalComponent />
    <DescModalComponent />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
