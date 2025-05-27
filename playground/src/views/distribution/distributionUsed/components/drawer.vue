<script lang="ts" setup>
import type { VbenFormProps } from '@vben/common-ui';

import type { DistributionUsedInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionUsedDrawerListApi } from '#/api';

import { drawerFilterSchema } from '../formData';
import { drawerColumns } from '../tableData';

const data = ref<any>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: drawerFilterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};
const gridOptions: VxeGridProps<DistributionUsedInfo> = {
  columns: drawerColumns(init),
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getDistributionUsedDrawerListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          spread_id: data.value.row?.id,
          ...formValues,
        });
      },
    },
  },
};

const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

function init() {
  query();
}

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    data.value.reload?.();
    drawerApi.close();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      data.value = drawerApi.getData<Record<string, any>>();
    }
  },
});
</script>
<template>
  <Drawer title="回填地址" class="w-[50%]" destroy-on-close>
    <Grid />
  </Drawer>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
