<script setup lang="ts">
import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deletePermissionDeptApi, getPermissionDeptListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const gridOptions: VxeGridProps<any> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async () => {
        const res = await getPermissionDeptListApi({});
        return {
          pageInfo: {
            total: res.length,
          },
          items: res,
        };
      },
    },
  },
  treeConfig: {
    rowField: 'id',
    showLine: true,
    childrenField: 'children',
  },
};
const [Grid, { query }] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: any) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteDept = async (item: any) => {
  const dele = await deletePermissionDeptApi({ ids: item?.id });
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
    <Card title="部门列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['system:dept:save']"
        >
          创建部门
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-permission-dept-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['system:dept:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteDept(row)"
          >
            <Button
              key="list-permission-dept-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['system:dept:delete']"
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
