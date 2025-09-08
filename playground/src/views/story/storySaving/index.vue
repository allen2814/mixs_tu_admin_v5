<script setup lang="ts">
import type { VxeGridProps } from '#/adapter/vxe-table';
import type { RowType } from '#/views/common/vxeTable/gridOptions';

import { useRoute } from 'vue-router';

import { Card } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getStorySavingPayListApi } from '#/api';
import Banner from '#/views/components/banner.vue';

import Chart from './components/chart.vue';
import { columns } from './tableData';

const route = useRoute();
const userStoryId = route.query.user_story_id as string;
const type = route.query.type;

const gridOptions: VxeGridProps<RowType> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          type,
          user_story_id: userStoryId,
          ...formValues,
        };
        const res = await getStorySavingPayListApi(params);
        return res;
      },
    },
  },
};
const [Grid] = useVbenVxeGrid({ gridOptions });
</script>

<template>
  <div class="p-2">
    <Card>
      <Chart :user-story-id="userStoryId" :type="type" />
      <Banner is-circle title="打款记录" />
      <Grid />
    </Card>
  </div>
</template>
