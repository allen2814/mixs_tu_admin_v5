<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { SystemRedeemInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getSystemRedeemListApi } from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';

import { filterSchema } from '../formData';
import { columns } from '../tableData';
import ExtraModal from './modal.vue';

const props = defineProps<{
  activeKey: string;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<SystemRedeemInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getSystemRedeemListApi({
          card_type: props.activeKey,
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
};
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: SystemRedeemInfo) => {
  modalApi.setData({
    isUpdate,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

// 组件激活时（keep-alive 切换回来时）重新请求数据
const reloadOnTabChange = createTabTableReload(gridApi);
useActivatedReload(gridApi);

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <div class="p-2">
    <Card title="兑换码列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['promotion:redeem:save']"
        >
          创建兑换码
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-system-redeem-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
          >
            编辑
          </Button>
        </template>
      </Grid>
    </Card>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
