<script lang="ts" setup>
import type {
  AppointmentRankingActivityInfo,
  AppointmentRankingSeriesInfo,
} from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteAppointmentRankingSeriesApi,
  getAppointmentRankingSeriesListApi,
} from '#/api';

import SeriesModal from './seriesModal.vue';
import { seriesColumns } from './seriesTableData';

const data = ref<{
  reload?: () => void;
  row?: AppointmentRankingActivityInfo;
}>({});

const gridOptions = ref<VxeGridProps<AppointmentRankingSeriesInfo>>({
  columns: seriesColumns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        if (!data.value.row?.id) {
          return {
            pageInfo: { total: 0 },
            items: [],
          };
        }
        const result = (await getAppointmentRankingSeriesListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ranking_id: data.value.row.id,
        })) as any;
        return result;
      },
    },
  },
  showHeader: true,
});

const [Grid, { query }] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<AppointmentRankingSeriesInfo>,
});

const [SeriesModalComponent, seriesModalApi] = useVbenModal({
  connectedComponent: SeriesModal,
});

const openSeriesModal = (
  isUpdate?: boolean,
  row?: AppointmentRankingSeriesInfo,
) => {
  seriesModalApi.setData({
    isUpdate,
    ranking_id: data.value?.row?.id,
    reload: async () => {
      await query();
    },
    row,
  });
  seriesModalApi.open();
};

const deleteSeries = async (item: AppointmentRankingSeriesInfo) => {
  const del = await deleteAppointmentRankingSeriesApi({ ids: item?.id });
  if (del) {
    message.success('删除成功');
    await query();
  } else {
    message.warning({
      content: '删除失败',
    });
  }
};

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
      const init = drawerApi.getData<Record<string, any>>();
      data.value = init;
      // 打开抽屉时查询剧集列表
      query();
    }
  },
});
</script>
<template>
  <Drawer destroy-on-close title="预约管理" class="w-1/2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openSeriesModal()"
            v-access:code="['activity:ranking:series']"
          >
            新增剧集
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-series-update"
            class="anticon"
            type="link"
            @click="openSeriesModal(true, row)"
            v-access:code="['activity:ranking:series']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteSeries(row)"
            v-access:code="['activity:ranking:series']"
          >
            <Button
              key="list-series-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['activity:ranking:series']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <SeriesModalComponent />
  </Drawer>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
