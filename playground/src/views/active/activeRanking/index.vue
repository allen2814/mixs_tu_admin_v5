<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppointmentRankingActivityInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteAppointmentRankingActivityApi,
  getAppointmentRankingActivityListApi,
} from '#/api';

import ActivityModal from './component/modal.vue';
import SeriesDrawer from './component/seriesDrawer.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AppointmentRankingActivityInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params: any = {
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        };
        return await getAppointmentRankingActivityListApi(params);
      },
    },
  },
};

const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [ActivityModalComponent, activityModalApi] = useVbenModal({
  connectedComponent: ActivityModal,
});

const openActivityModal = (
  isUpdate?: boolean,
  row?: AppointmentRankingActivityInfo,
) => {
  activityModalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  activityModalApi.open();
};

const [SeriesDrawerComponent, seriesDrawerApi] = useVbenDrawer({
  connectedComponent: SeriesDrawer,
});

const openSeriesDrawer = (row: AppointmentRankingActivityInfo) => {
  seriesDrawerApi.setData({
    ranking_id: row.id,
    reload: query,
    row,
  });
  seriesDrawerApi.open();
};

const deleteActivity = async (item: AppointmentRankingActivityInfo) => {
  const del = await deleteAppointmentRankingActivityApi({ ids: item?.id });
  if (del) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openActivityModal()"
            v-access:code="['activity:ranking:save']"
          >
            新建活动
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-activity-update"
            class="anticon"
            type="link"
            @click="openActivityModal(true, row)"
            v-access:code="['activity:ranking:update']"
          >
            活动编辑
          </Button>
          <Button
            key="list-activity-series"
            class="anticon"
            type="link"
            @click="openSeriesDrawer(row)"
            v-access:code="['activity:ranking:series']"
          >
            预约管理
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteActivity(row)"
            v-access:code="['activity:ranking:delete']"
          >
            <Button
              key="list-activity-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['activity:ranking:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <ActivityModalComponent />
    <SeriesDrawerComponent />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
