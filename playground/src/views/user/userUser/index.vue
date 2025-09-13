<script setup lang="ts">
import type { UserUserInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteUserUserApi, getUserUserListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import ExtraUpdateModal from './component/userInfoModal.vue';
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
  height: 'auto',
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

const openModal = (
  isUpdate?: boolean,
  row?: null | UserUserInfo,
  type?: 'create' | 'member' | 'update',
) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
    type,
  });
  modalApi.open();
};

const [UpdateModal, updateModalApi] = useVbenModal({
  connectedComponent: ExtraUpdateModal,
});

const openUpdateModal = (isUpdate?: boolean, row?: null | UserUserInfo) => {
  updateModalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  updateModalApi.open();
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
  <div>
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openUpdateModal(false, null)"
            v-access:code="['user:user:save']"
          >
            创建用户
          </Button>
        </template>
        <template #action="{ row }">
          <div>
            <Button
              key="list-user-update"
              class="anticon"
              type="link"
              @click="openUpdateModal(true, row)"
              v-access:code="['user:user:update', 'user:user:golden']"
            >
              信息编辑
            </Button>
            <Button
              key="list-user-update"
              class="anticon"
              type="link"
              @click="openModal(true, row, 'update')"
              v-access:code="['user:user:update', 'user:user:golden']"
            >
              充值编辑
            </Button>
          </div>
          <div>
            <Button
              key="list-user-update"
              class="anticon"
              type="link"
              @click="openModal(true, row, 'member')"
              v-access:code="['user:user:member']"
            >
              会员编辑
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
          </div>
        </template>
      </Grid>
      <Modal />
      <UpdateModal />
    </Page>
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
