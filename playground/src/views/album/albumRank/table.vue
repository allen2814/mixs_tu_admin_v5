<script setup lang="ts">
import type { UnifiedSearchHotInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumRankApi, getAlbumRankListApi } from '#/api';

import ExtraModal from './component/modal.vue';

const { item } = defineProps<{ item: any }>();

const gridOptions: VxeGridProps<UnifiedSearchHotInfo> = {
  columns: item?.columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const path = item?.listUrl;
        const res = await getAlbumRankListApi(
          {
            page: page.currentPage,
            pageSize: page.pageSize,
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
const [Grid, { reload }] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: UnifiedSearchHotInfo) => {
  modalApi.setData({
    isUpdate,
    item,
    reload,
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
  reload();
};

defineExpose({
  reload,
});
</script>

<template>
  <Grid>
    <template #action="{ row }">
      <Button
        key="list-album-rank-update"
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
        @confirm="deleteAlbumRank(row)"
      >
        <Button key="list-album-rank-delete" class="anticon" type="link" danger>
          删除
        </Button>
      </Popconfirm>
    </template>
  </Grid>
  <Modal />
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
