<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppRingtoneInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAppRingtoneApi, getAppRingtoneListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AppRingtoneInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formData) => {
        const res = await getAppRingtoneListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formData,
        });
        const items = Array.isArray(res) ? res : ((res as any)?.items ?? []);
        const total = (res as any)?.pageInfo?.total ?? items.length;
        return { pageInfo: { total }, items };
      },
    },
  },
};

const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AppRingtoneInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteRingtone = async (item: AppRingtoneInfo) => {
  const del = await deleteAppRingtoneApi({ ids: item?.id });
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
          <Button type="primary" @click="openModal()">新增铃声</Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-app-ringtone-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteRingtone(row)"
          >
            <Button
              key="list-app-ringtone-delete"
              class="anticon"
              type="link"
              danger
            >
              删除
            </Button>
          </Popconfirm>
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
