<script lang="ts" setup>
import type { AlbumFeaturedTreeRootInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumFeaturedItemApi, getAlbumFeaturedItemListApi } from '#/api';
import EditableSort from '#/component/EditableSort/index.vue';

import { featuredColumns } from '../tableData';
import FeatureExtraModal from './featuredModal.vue';

const data = ref<any>();

const featuredColumn = computed(() => {
  const typeProps = (data.value?.type ?? 1) as number;
  const fieldMap = {
    1: [
      {
        field: 'album_name',
        title: '关联剧集',
      },
      {
        field: 'sound_name',
        title: '关联音频',
      },
    ],
    2: [
      {
        field: 'album_name',
        title: '关联小说',
      },
    ],
    3: [
      {
        field: 'album_name',
        title: '音乐',
      },
    ],
  }[typeProps];
  return featuredColumns(fieldMap);
}) as any;
const gridOptions: VxeGridProps<AlbumFeaturedTreeRootInfo> = {
  columns: featuredColumn.value,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAlbumFeaturedItemListApi({
          category_id: data.value.row.id,
          orderBy: 'sort_order',
          orderType: 'asc',
          page: page.currentPage,
          pageSize: page.pageSize,
          type: data.value.type,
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
      data.value = drawerApi.getData<Record<string, any>>();
    }
  },
});
const deleteFeaturedItem = async (row: AlbumFeaturedTreeRootInfo) => {
  const res = await deleteAlbumFeaturedItemApi({ ids: row.id });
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
  connectedComponent: FeatureExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumFeaturedTreeRootInfo) => {
  modalApi.setData({
    category_id: data.value.row.id,
    isUpdate,
    reload: query,
    row,
    sign: data.value.row.sign,
  });
  modalApi.open();
};
</script>
<template>
  <Drawer title="推荐位" class="w-[75%]" destroy-on-close>
    <template #extra>
      <Button
        style="margin-right: 40px"
        type="primary"
        @click="openModal()"
        v-access:code="['featured:rec:save']"
      >
        创建
      </Button>
    </template>
    <div>
      <Grid>
        <template #edit_num="{ row }">
          <EditableSort
            :id="row.id"
            path="/featured/category/update"
            field="sort_order"
            :query="query"
            :row="row"
          />
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-featured-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['featured:rec:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteFeaturedItem(row)"
          >
            <Button
              key="list-album-featured-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['featured:rec:delete']"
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
