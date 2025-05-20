<script setup lang="ts">
import type { HomeContinuousInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { reactive } from 'vue';

import { Page } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getHomeContinuousListApi } from '#/api';
import { formatNumber8 } from '#/views/common/format';

import { columns } from './tableData';

const countRow = reactive({
  agreement_user: 0,
  close_user: 0,
  date: '合计',
  earnings_money: 0,
  net: 0,
  total_income: 0,
});

const gridOptions: VxeGridProps<HomeContinuousInfo> = {
  columns,
  footerData: [countRow],
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getHomeContinuousListApi({
          orderBy: 'date',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
        });
        Object.assign(countRow, {
          ...res?.sum,
          agreement_user: formatNumber8(res?.sum?.agreement_user),
          earnings_money: formatNumber8(res?.sum?.estimate_money / 100).toFixed(
            2,
          ),
          net: formatNumber8(res?.sum?.agreement_user) - res?.sum?.close_user,
        });
        return res;
      },
    },
    autoLoad: true,
    columnConfig: {
      resizable: true,
    },
  },
  showFooter: false,
};
const [Grid] = useVbenVxeGrid({ gridOptions });
</script>

<template>
  <Page auto-content-height>
    <Grid />
  </Page>
</template>
