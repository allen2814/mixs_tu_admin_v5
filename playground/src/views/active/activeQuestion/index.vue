<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { ActiveQuestionActivityInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteActiveQuestionActivityApi,
  getActiveQuestionListApi,
} from '#/api';

import ActivityModal from './component/modal.vue';
import QuestionDrawer from './component/questionDrawer.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<ActiveQuestionActivityInfo> = {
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
        return await getActiveQuestionListApi(params);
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
  row?: ActiveQuestionActivityInfo,
) => {
  activityModalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  activityModalApi.open();
};

const [QuestionDrawerComponent, questionDrawerApi] = useVbenDrawer({
  connectedComponent: QuestionDrawer,
});

const openQuestionDrawer = (row: ActiveQuestionActivityInfo) => {
  questionDrawerApi.setData({
    reload: query,
    row,
  });
  questionDrawerApi.open();
};

const deleteActivity = async (item: ActiveQuestionActivityInfo) => {
  if (item?.id === undefined || item?.id === null) return;
  const del = await deleteActiveQuestionActivityApi({ ids: item.id });
  if (del) {
    message.success('删除成功');
  } else {
    message.warning({ content: '删除失败' });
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
            v-access:code="['activity:question:save']"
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
            v-access:code="['activity:question:update']"
          >
            活动编辑
          </Button>
          <Button
            key="list-activity-question"
            class="anticon"
            type="link"
            @click="openQuestionDrawer(row)"
          >
            答题管理
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteActivity(row)"
            v-access:code="['activity:question:delete']"
          >
            <Button
              key="list-activity-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['activity:question:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <ActivityModalComponent />
    <QuestionDrawerComponent />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
