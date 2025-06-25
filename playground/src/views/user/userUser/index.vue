<script setup lang="ts">
import type { UserUserInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteUserUserApi, getUserUserListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridColumns = computed(() => {
  return columns(init);
});

const gridOptions: VxeGridProps<UserUserInfo> = {
  columns: gridColumns.value,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getUserUserListApi({
          orderBy: 'user_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          showCoupon: true,
          showYp: true,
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

const openModal = (isUpdate?: boolean, row?: UserUserInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteUser = async (item: UserUserInfo) => {
  const dele = await deleteUserUserApi({ ids: item?.user_id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  init();
};

function init() {
  query();
}
</script>

<template>
  <div class="p-2">
    <Card title="用户列表">
      <template #extra>
        <Button type="primary" @click="openModal()"> 创建用户 </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-user-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['user:user:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteUser(row)"
            v-access:code="['user:user:delete']"
          >
            <Button
              key="list-user-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['user:user:delete']"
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
