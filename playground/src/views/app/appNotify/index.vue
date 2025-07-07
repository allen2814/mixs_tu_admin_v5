<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppNotifyInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteAppNotifyApi,
  getAppNotifyListApi,
  refreshAppNotifyApi,
} from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AppNotifyInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAppNotifyListApi({
          orderBy: ['updated_at', 'system_messages_id'],
          orderType: ['desc', 'desc'],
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

const openModal = () => {
  modalApi.setData({
    reload: query,
  });
  modalApi.open();
};

const refreshNotify = async (item: AppNotifyInfo) => {
  const res = await refreshAppNotifyApi(item.system_messages_id);
  if (res) {
    message.success('操作成功');
  }
  query();
};
const deleteNotify = async (item: AppNotifyInfo) => {
  const dele = await deleteAppNotifyApi({ ids: item?.system_messages_id });
  if (dele) {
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
    <Card title="系统通知">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['app:notify:save']"
        >
          创建通知
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-app-notify-refresh"
            class="anticon"
            type="link"
            @click="refreshNotify(row)"
            :disabled="
              !(dayjs().diff(row.updated_at, 'day') <= 5 && row.status === 1)
            "
            v-access:code="['app:notify:update']"
          >
            更新数据
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteNotify(row)"
          >
            <Button
              key="list-app-notify-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['app:notify:delete']"
            >
              删除
            </Button>
          </Popconfirm>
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
