<script setup lang="ts">
import type { UserFeedbackInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getFeedbackListApi } from '#/api';
import TableImg from '#/views/components/tableImg.vue';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<UserFeedbackInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getFeedbackListApi({
          orderBy: 'system_user_feedback_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: UserFeedbackInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};
</script>

<template>
  <div class="p-2">
    <Card title="用户反馈列表">
      <Grid>
        <template #images="{ row }">
          <TableImg :img-list="row.img_url" />
        </template>
        <template #action="{ row }">
          <Button
            key="list-user-feedback-reply"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            :disabled="row.reply"
          >
            {{ row.reply ? '已回复' : '回复' }}
          </Button>
        </template>
      </Grid>
    </Card>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
