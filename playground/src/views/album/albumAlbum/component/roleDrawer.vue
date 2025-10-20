<script lang="ts" setup>
import type { AlbumRoleInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumRoleApi, getAlbumRoleListApi } from '#/api';

import { roleColumns } from '../tableData';
import ExtraModal from './roleModal.vue';

const data = ref<any>();
const gridOptions: VxeGridProps<AlbumRoleInfo> = {
  columns: roleColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getAlbumRoleListApi({
          album_id: data.value.album_id,
          page: page.currentPage,
          pageSize: page.pageSize,
        });
        return {
          pageInfo: {
            currentPage: page.currentPage,
            pageSize: page.pageSize,
            total: res?.length,
          },
          items: res,
        };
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
const deleteRole = async (row: AlbumRoleInfo) => {
  const res = await deleteAlbumRoleApi({
    album_id: data.value.album_id,
    role_id: row.role_id,
  });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};
const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumRoleInfo) => {
  modalApi.setData({
    album_id: data.value.album_id,
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};
</script>
<template>
  <Drawer title="剧集角色" class="w-[50%]" destroy-on-close>
    <template #extra>
      <Button
        style="margin-right: 40px"
        type="primary"
        @click="openModal()"
        v-access:code="['album:role:save']"
      >
        创建角色
      </Button>
    </template>
    <div>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-album-role-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['album:role:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteRole(row)"
          >
            <Button
              key="list-album-role-delete"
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
  <Modal />
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
