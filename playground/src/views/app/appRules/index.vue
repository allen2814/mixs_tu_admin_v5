<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppRulesInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getAppRulesListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AppRulesInfo> = {
  columns: columns(init),
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const result = await getAppRulesListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });

        return result;
      },
    },
  },
};

const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AppRulesInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

function init() {
  query();
}
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal(false)"
            v-access:code="['recharge:rule:save']"
          >
            创建规则
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-app-activity-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['recharge:rule:update']"
          >
            编辑
          </Button>
        </template>
      </Grid>
      <Modal />
    </Page>
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
