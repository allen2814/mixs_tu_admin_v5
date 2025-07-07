<script lang="ts" setup>
import type { AlbumDistributionInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
// import { deleteAlbumDistributionApi, getAlbumDistributionListApi } from '#/api';
import { getAlbumDistributionListApi } from '#/api';

import { drawerColumns } from '../tableData';
import ExtraModal from './modal.vue';

const data = ref<any>();
const gridOptions: VxeGridProps<AlbumDistributionInfo> = {
  columns: drawerColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAlbumDistributionListApi({
          is_use: data.value?.is_use,
          page: page.currentPage,
          pageSize: page.pageSize,
          product_id: data.value?.row?.[data.value?.rowKey],
          spread_type: data.value?.spread_type,
        });
      },
    },
  },
  showHeader: true,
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
      const init = drawerApi.getData<Record<string, any>>();
      data.value = init;
    }
  },
});
// const deleteDistribution = async (row: AlbumDistributionInfo) => {
//   const res = await deleteAlbumDistributionApi({ ids: row.id });
//   if (res) {
//     message.success('删除成功');
//   } else {
//     message.warning({
//       content: '删除失败',
//     });
//   }
//   query();
// };
const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumDistributionInfo) => {
  modalApi.setData({
    isUpdate,
    name: data.value?.name,
    product_id: data.value?.row?.[data.value?.rowKey],
    reload: query,
    row,
    spread_type: data.value?.spread_type,
  });
  modalApi.open();
};
</script>
<template>
  <Drawer title="别名管理" class="w-[50%]" destroy-on-close>
    <template #extra>
      <Button style="margin-right: 40px" type="primary" @click="openModal()">
        新增
      </Button>
    </template>
    <div>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-album-sound-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['album:audio:update']"
          >
            编辑
          </Button>
          <!-- <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteDistribution(row)"
          >
            <Button
              key="list-album-sound-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:audio:delete']"
            >
              删除
            </Button>
          </Popconfirm> -->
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
