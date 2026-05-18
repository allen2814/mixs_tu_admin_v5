<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { SystemCrontabInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteSystemCrontabApi,
  getSystemCrontabListApi,
  runSystemCrontabApi,
} from '#/api';
import { useActivatedReload, useTabPropReload } from '#/utils';

import ExtraDrawer from './component/drawer.vue';
import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns, customColumns } from './tableData';

const props = defineProps<{
  activeKey: string;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const columnsComputed = (activeKey: string) => {
  return activeKey === 'custom' ? customColumns : columns;
};

const gridOptions: VxeGridProps<SystemCrontabInfo> = {
  columns: columnsComputed(props.activeKey) as any,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getSystemCrontabListApi({
          crontab_type: props.activeKey,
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
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: SystemCrontabInfo) => {
  modalApi.setData({
    crontab_type: props.activeKey,
    isUpdate,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

// 组件激活时（keep-alive 切换回来时）重新请求数据
useTabPropReload(gridApi, () => props.activeKey, {
  onTabChange: () => {
    gridApi.setState({
      gridOptions: {
        columns: columnsComputed(props.activeKey) as any,
      },
    });
  },
});
useActivatedReload(gridApi);

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openDrawer = (row: SystemCrontabInfo) => {
  drawerApi.setData({
    row,
  });
  drawerApi.open();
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
  gridApi.query();
};
const handleRun = async (row: SystemCrontabInfo) => {
  const res = await runSystemCrontabApi({ id: row.id });
  if (res) {
    message.success('执行成功');
  } else {
    message.warning({
      content: '执行失败',
    });
  }
  gridApi.query();
};
</script>

<template>
  <Grid>
    <template #toolbar-tools>
      <Button type="primary" @click="openModal()"> 创建任务 </Button>
    </template>
    <template #action="{ row }">
      <Button
        key="list-system-crontab-run"
        class="anticon"
        type="text"
        @click="handleRun(row)"
      >
        执行一次
      </Button>
      <Button
        key="list-system-crontab-log"
        class="anticon"
        type="text"
        @click="openDrawer(row)"
      >
        日志
      </Button>
      <Button
        key="list-system-crontab-update"
        class="anticon"
        type="text"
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
          type="text"
          danger
        >
          删除
        </Button>
      </Popconfirm>
    </template>
  </Grid>
  <Modal />
  <Drawer />
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
