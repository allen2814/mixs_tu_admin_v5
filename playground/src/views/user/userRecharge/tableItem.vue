<script setup lang="ts">
import type { UserRechargeInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getRechargeListApi } from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';

import { filterSchema } from './formData';
import { columns } from './tableData';

const props = defineProps<{
  activeKey: string;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const sumTotalRef = ref(0);

const gridOptions: VxeGridProps<UserRechargeInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page, sort }, formValues) => {
        const params = {
          is_svip: props.activeKey,
          orderBy: sort.field ?? 'id',
          orderType: sort.order ?? 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        const res = await getRechargeListApi(params);
        sumTotalRef.value = res.sumTotal;
        return res;
      },
    },
    sort: true,
  },
  sortConfig: {
    defaultSort: {
      field: 'id',
      order: 'desc',
    },
    remote: true,
  },
};
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

// 组件激活时（keep-alive 切换回来时）重新请求数据
const reloadOnTabChange = createTabTableReload(gridApi);
useActivatedReload(gridApi);

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});

const sumTotal = computed(() => {
  return Number((sumTotalRef.value / 100).toFixed(2));
});
</script>

<template>
  <Grid>
    <template #toolbar-tools>
      <Tag class="text-xl" color="#f50">
        合计金额:
        <span class="text-2xl">{{ sumTotal }}</span>
        元
      </Tag>
    </template>
    <template #charge_info="{ row }">
      <div class="text-center">
        <div v-if="row.charge_type === 1">
          <div>
            <span class="text-gray-400">币: </span>
            <span class="whitespace-pre-wrap">{{ row.egold }}</span>
          </div>
          <div>
            <span class="text-gray-400">券: </span>
            <span class="whitespace-pre-wrap">{{ row.coupon }} </span>
          </div>
        </div>
        <div v-else>
          <span class="text-gray-400">时长: </span>
          <span class="whitespace-pre-wrap" v-if="row.rule.type_id === 5">
            {{ row.day_time }}
            {{
              row.day_type === 1
                ? '天'
                : row.day_type === 2
                  ? '小时'
                  : row.day_type === 3
                    ? '分钟'
                    : '秒'
            }}
          </span>
          <span class="whitespace-pre-wrap" v-else>
            {{ row.month_time / 86400 }}天
          </span>
        </div>
      </div>
    </template>
  </Grid>
</template>
