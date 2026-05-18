<script setup lang="ts">
import type { UnifiedSearchHotInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumRankApi, getAlbumRankListApi } from '#/api';
import { useActivatedReload } from '#/utils';
import EditableSort from '#/views/components/editableSort.vue';

import ExtraModal from './component/modal.vue';

const { item } = defineProps<{ item: any }>();

const gridOptions: VxeGridProps<UnifiedSearchHotInfo> = {
  columns: item?.columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const path = item?.listUrl;
        const res = await getAlbumRankListApi(
          {
            page: page.currentPage,
            pageSize: page.pageSize,
            ...item?.params,
          },
          path,
        );
        if (res?.items) return res;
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
const [Grid, gridApi] = useVbenVxeGrid({ gridOptions });

// 组件激活时（keep-alive 切换回来时）重新请求数据
useActivatedReload(gridApi);

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: UnifiedSearchHotInfo) => {
  modalApi.setData({
    isUpdate,
    item,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const deleteAlbumRank = async (row: UnifiedSearchHotInfo) => {
  const filed = item?.rowKey as keyof UnifiedSearchHotInfo;
  const dele = await deleteAlbumRankApi(row[filed], item?.deleteUrl);
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  gridApi.query();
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
            v-access:code="['album:rank:save']"
          >
            创建
          </Button>
        </template>
        <template #edit_num="{ row }">
          <EditableSort
            :access-code="['album:rank:update']"
            :id="row[item?.rowKey]"
            :path="item?.editUrl"
            field="sort_order"
            :query="gridApi.query"
            :row="row"
          />
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-rank-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['album:rank:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteAlbumRank(row)"
          >
            <Button
              key="list-album-rank-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:rank:delete']"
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
