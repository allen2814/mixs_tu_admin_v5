<script lang="ts" setup>
import type { SystemCrontabLogInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteSystemCrontabLogApi, getSystemCrontabLogListApi } from '#/api';

import { logColumns } from '../tableData';

const data = ref<any>();
const gridOptions: VxeGridProps<SystemCrontabLogInfo> = {
  columns: logColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getSystemCrontabLogListApi({
          crontab_id: data.value.row.id,
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
};

const [Grid, { query }] = useVbenVxeGrid({ gridOptions });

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
      data.value = drawerApi.getData<Record<string, any>>();
    }
  },
});
const deleteLog = async (row: SystemCrontabLogInfo) => {
  const res = await deleteSystemCrontabLogApi({ ids: row.id });
  if (res) {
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
  <Drawer title="执行日志" class="w-[50%]" destroy-on-close>
    <div>
      <Grid>
        <template #action="{ row }">
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteLog(row)"
          >
            <Button
              key="list-system-crontab-log-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:role:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </div>
  </Drawer>
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
