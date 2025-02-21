<script setup lang="ts">
import type { AlbumCvtheaterInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteAlbumCvtheaterApi,
  getAlbumCvtheaterListApi,
} from '#/api/album/albumCvtheater';

import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const gridOptions: VxeGridProps<AlbumCvtheaterInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAlbumCvtheaterListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
};
const [Grid, { reload }] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumCvtheaterInfo) => {
  modalApi.setData({
    isUpdate,
    reload,
    row,
  });
  modalApi.open();
};

const deleteCvtheater = async (item: AlbumCvtheaterInfo) => {
  const dele = await deleteAlbumCvtheaterApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  reload();
};
</script>

<template>
  <div class="p-2">
    <Card title="CV剧场列表">
      <template #extra>
        <Button type="primary" @click="openModal()"> 新增CV剧场 </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-album-cvtheater-update"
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
            @confirm="deleteCvtheater(row)"
          >
            <Button
              key="list-album-cvtheater-delete"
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
