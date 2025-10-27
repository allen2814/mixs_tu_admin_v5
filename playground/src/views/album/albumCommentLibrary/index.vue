<script setup lang="ts">
import type { AlbumCommentLibraryInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteAlbumCommentLibraryApi,
  getAlbumCommentLibraryListApi,
} from '#/api';

import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const gridOptions: VxeGridProps<AlbumCommentLibraryInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAlbumCommentLibraryListApi({
          orderBy: 'album_sound_comment_library_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumCommentLibraryInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteCommentLibrary = async (item: AlbumCommentLibraryInfo) => {
  const dele = await deleteAlbumCommentLibraryApi(
    item?.album_sound_comment_library_id,
  );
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
            v-access:code="['album:comment:library:save']"
          >
            新增评论
          </Button>
        </template>
        <template #action="{ row }">
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteCommentLibrary(row)"
          >
            <Button
              key="list-album-comment-library-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:comment:library:delete']"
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
