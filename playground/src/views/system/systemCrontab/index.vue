<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { SystemCrontabInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteSystemCrontabApi, getSystemCrontabListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const activeKey = ref<string>('custom');
const tabList = [
  {
    key: 'custom',
    tab: '剧集任务',
  },
  {
    key: 'system',
    tab: '系统任务',
  },
];

function handleTabChange(e: string) {
  activeKey.value = e;
}

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<SystemCrontabInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getSystemCrontabListApi({
          crontab_type: activeKey.value,
          orderBy: 'id',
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

const openModal = (isUpdate?: boolean, row?: SystemCrontabInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteCrontab = async (item: SystemCrontabInfo) => {
  const dele = await deleteSystemCrontabApi({ ids: item?.id });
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
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <template #extra>
        <Button type="primary" @click="openModal()"> 创建任务 </Button>
      </template>
      <Grid :key="activeKey">
        <template #action="{ row }">
          <Button
            key="list-system-crontab-update"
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
            @confirm="deleteCrontab(row)"
          >
            <Button
              key="list-system-crontab-delete"
              class="anticon"
              type="link"
              danger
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
