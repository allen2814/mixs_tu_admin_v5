<script setup lang="ts">
import type { AlbumFeaturedTreeRootInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumFeaturedApi, getAlbumFeaturedListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';

import ExtraDrawer from './component/drawer.vue';
import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const { type } = defineProps<{
  type: number;
}>();

const gridOptions: VxeGridProps<AlbumFeaturedTreeRootInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getAlbumFeaturedListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          type,
        });
        return { pageInfo: { total: res.length }, items: res };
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

const openModal = (isUpdate?: boolean, row?: AlbumFeaturedTreeRootInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
    type,
  });
  modalApi.open();
};

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openDrawer = (row: AlbumFeaturedTreeRootInfo) => {
  drawerApi.setData({
    reload: query,
    row,
    type,
  });
  drawerApi.open();
};

const deleteFeatured = async (item: AlbumFeaturedTreeRootInfo) => {
  const dele = await deleteAlbumFeaturedApi({ ids: item?.id });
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
    <Card title="推荐位列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['featured:category:save']"
        >
          新增推荐位
        </Button>
      </template>
      <Grid>
        <template #edit_num="{ row }">
          <EditableSort
            :access-code="['featured:category:sort']"
            :id="row.id"
            path="/featured/category/update"
            field="sort_order"
            :query="query"
            :row="row"
          />
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-cv-update"
            class="anticon"
            type="text"
            :disabled="row.children"
            @click="openDrawer(row)"
            v-access:code="['featured:rec:index']"
          >
            推荐位
          </Button>
          <Button
            key="list-album-featured-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['featured:category:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteFeatured(row)"
          >
            <Button
              key="list-album-cv-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['featured:category:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Card>
    <Modal />
    <Drawer />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
