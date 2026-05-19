<script setup lang="ts">
import type { HeatDetailModalData, HeatDetailRow } from './typings';

import type { VbenFormProps, VbenFormSchema } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, Popover } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { createTabTableReload, useActivatedReload } from '#/utils';

import HeatDetailModal from './HeatDetailModal.vue';

const props = defineProps<{
  chartApi: HeatDetailModalData['chartApi'];
  chartIdKey: string;
  /** 行字段名，用于取折线图所需 id（如漫剧为 anime_id） */
  chartRowField?: string;
  columns: VxeGridProps['columns'];
  editAuthCodes: string[];
  fetchList: (params: Record<string, any>) => Promise<any>;
  filterSchema: VbenFormSchema[];
  /** 热度列展示：wan=xx.xxw（广播剧），none=整数热度（漫剧接口 heat） */
  heatValueSuffix?: 'none' | 'wan';
  /** 广播剧商剧/免费剧筛选；不传则不带给列表接口 */
  isCommercial?: string;
  /** 打开编辑弹窗时拉取详情（漫剧 rank/detail） */
  loadRowDetail?: HeatDetailModalData['loadRowDetail'];
  /** 列表排序字段，漫剧接口为 heat */
  orderByField?: string;
  rowIdKey: keyof HeatDetailRow & string;
  titleKey: keyof HeatDetailRow & string;
  updateHeat: HeatDetailModalData['updateHeat'];
}>();

const sortField = () => props.orderByField ?? 'heat_value';
const heatSuffix = () => props.heatValueSuffix ?? 'wan';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: props.filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<HeatDetailRow> = {
  columns: props.columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await props.fetchList({
          orderBy: sortField(),
          orderType: 'descend',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
          ...(props.isCommercial !== undefined && props.isCommercial !== ''
            ? { is_commercial: props.isCommercial }
            : {}),
        });
      },
    },
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: HeatDetailModal,
});

const openModal = (row: HeatDetailRow) => {
  modalApi.setData({
    chartApi: props.chartApi,
    chartIdKey: props.chartIdKey,
    chartRowField: props.chartRowField,
    loadRowDetail: props.loadRowDetail,
    reload: gridApi.query,
    row,
    rowIdKey: props.rowIdKey,
    titleKey: props.titleKey,
    updateHeat: props.updateHeat,
  } satisfies HeatDetailModalData);
  modalApi.open();
};

const reloadOnTabChange = createTabTableReload(gridApi);
useActivatedReload(gridApi);

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #heatValue="{ row = {} }">
          <Popover trigger="hover">
            <template #content>
              <p>初始值：{{ row.initial_value ?? '--' }}</p>
              <p>最低值：{{ row.minimum_value ?? '--' }}</p>
              <p>衰减系数：{{ row.decay_coefficient?.toFixed?.(4) ?? '--' }}</p>
            </template>
            <a v-if="heatSuffix() === 'wan'" class="font-medium">
              {{ (row.heat_value ?? row.heat)?.toFixed?.(2) }}w
            </a>
            <a v-else class="font-medium">
              {{ Number(row.heat_value ?? row.heat ?? 0).toLocaleString() }}
            </a>
          </Popover>
        </template>
        <template #action="{ row }">
          <Button
            key="list-heat-update"
            class="anticon"
            type="link"
            @click="openModal(row)"
            v-access:code="props.editAuthCodes"
          >
            编辑热度值
          </Button>
        </template>
      </Grid>
    </Page>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
