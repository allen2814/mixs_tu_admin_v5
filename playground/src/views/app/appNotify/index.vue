<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppNotifyInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  getAppNotifyListApi,
  putDownAppNotifyApi,
  refreshAppNotifyApi,
} from '#/api';

import ExtraTypeDrawer from './component/drawer.vue';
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
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAppNotifyListApi({
          orderBy: ['updated_at', 'id'],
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

const openModal = (row?: AppNotifyInfo) => {
  modalApi.setData({
    isUpdate: !!row,
    reload: query,
    row,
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
const putDownNotify = async (item: AppNotifyInfo) => {
  const putDown = await putDownAppNotifyApi(item?.id);
  if (putDown) {
    message.success('下架成功');
  } else {
    message.warning({
      content: '下架失败',
    });
  }
  query();
};

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraTypeDrawer,
});
const openDrawer = (row: AppNotifyInfo) => {
  drawerApi.setData({
    reload: query,
    row,
  });
  drawerApi.open();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['app:notify:save']"
          >
            创建通知
          </Button>
        </template>
        <template #action="{ row }">
          <div>
            <Button
              key="list-app-notify-refresh"
              class="anticon"
              type="link"
              @click="openDrawer(row)"
            >
              类型
            </Button>
            <Button
              key="list-app-notify-refresh"
              class="anticon"
              type="link"
              @click="openModal(row)"
            >
              查看通知
            </Button>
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
          </div>
          <div>
            <Popconfirm
              v-if="row.online_status === 'online'"
              cancel-text="取消"
              ok-text="确认"
              @cancel="() => {}"
              @confirm="putDownNotify(row)"
              v-access:code="['app:notify:offline']"
            >
              <template #title>
                <div>
                  <div>是否确认下架此条站内信？</div>
                  <span style="margin-top: 4px; color: #ff4d4f">
                    <span class="ml-1">下架后无法恢复</span>
                  </span>
                  <span style="margin-top: 4px">，确认吗？ </span>
                </div>
              </template>
              <Button
                key="list-app-notify-putDown"
                class="anticon"
                type="link"
                danger
              >
                下架
              </Button>
            </Popconfirm>
            <Button v-else class="anticon" type="link" disabled>
              已下架
            </Button>
          </div>
        </template>
      </Grid>
    </Page>
    <Modal />
    <Drawer />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
