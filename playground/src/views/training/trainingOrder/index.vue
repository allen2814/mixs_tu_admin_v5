<script setup lang="ts">
import type { TrainingOrderInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { Page } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getTrainingOrderListApi } from '#/api';

import { filterSchema } from './formData';
import { columns } from './tableData';

const sumTotalRef = ref(0);
const sumTotal = computed(() => {
  return Number((sumTotalRef.value / 100).toFixed(2));
});
const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};
const gridOptions: VxeGridProps<TrainingOrderInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getTrainingOrderListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
        sumTotalRef.value = res.sum_money || 0;
        return res;
      },
    },
  },
};
const [Grid] = useVbenVxeGrid({ formOptions, gridOptions });
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Tag class="text-xl" color="#f50">
            合计金额:
            <span class="text-2xl">{{ sumTotal }}</span>
            元
          </Tag>
        </template>
      </Grid>
    </Page>
  </div>
</template>
