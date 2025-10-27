<script setup lang="ts">
import type { AlbumSortInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumSortApi, getAlbumSortListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const gridOptions: VxeGridProps<AlbumSortInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getAlbumSortListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
        });
        return { pageInfo: { total: res.length }, items: res };
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumSortInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteSort = async (item: AlbumSortInfo) => {
  const dele = await deleteAlbumSortApi({ ids: item?.id });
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
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['album:sort:save']"
          >
            创建分类
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-sort-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['album:sort:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteSort(row)"
          >
            <Button
              v-access:code="['album:sort:delete']"
              key="list-album-sort-delete"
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
