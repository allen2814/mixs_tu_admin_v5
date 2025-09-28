<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AlbumDistributionInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import ExtraDrawer from './drawer.vue';

interface Auth {
  create: string[];
  delete: string[];
  update: string[];
}

const {
  api,
  auth,
  column = [],
  filterSchema,
  rowKey,
  spreadType,
} = defineProps<{
  api: (params: any) => Promise<any>;
  auth: Auth;
  column: VxeGridProps['columns'];
  filterSchema: VbenFormProps['schema'];
  rowKey: string;
  spreadType: number;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const columnComputed = computed(() => {
  // 后续加故事时使用
  return column;
});
const gridOptions: VxeGridProps<AlbumDistributionInfo> = {
  columns: columnComputed.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await api({
          page: page.currentPage,
          pageSize: page.pageSize,
          spread_type: spreadType,
          ...formValues,
        });
        return res;
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });
const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openDrawer = (row?: AlbumDistributionInfo, is_use?: number) => {
  drawerApi.setData({
    auth,
    is_use,
    name: row?.info?.name || row?.name || row?.title,
    reload: query,
    row,
    rowKey,
    spread_type: spreadType,
  });
  drawerApi.open();
};
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #spread_count="{ row }">
        <a class="text-lg text-blue-500" @click="openDrawer(row)">
          {{ row.spread_count }}
        </a>
      </template>
      <template #spread_unUse_count="{ row }">
        <a
          class="cursor-pointer text-lg text-blue-500"
          @click="openDrawer(row, 2)"
        >
          {{ row.spread_unUse_count }}
        </a>
      </template>
      <template #spread_use_count="{ row }">
        <a class="text-lg text-blue-500" @click="openDrawer(row, 1)">
          {{ row.spread_use_count }}
        </a>
      </template>
    </Grid>
  </Page>
  <Drawer />
</template>
