<script setup lang="ts">
import type { AlbumCommentInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { useAccess } from '@vben/access';
import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteAlbumCommentApi,
  ExportFileApi,
  getAlbumCommentListApi,
  recoverAlbumCommentApi,
} from '#/api';

import BatchExtraModal from './component/batchModal.vue';
import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { hasAccessByCodes } = useAccess();

const exportFormRef = ref<Record<string, any>>({});

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema.filter((item) => {
    if (item.fieldName === 'user_id') {
      return hasAccessByCodes(['user:user:index']);
    }
    return true;
  }),
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridColumns = computed(() => {
  return columns(init);
});

const gridOptions: VxeGridProps<AlbumCommentInfo> = {
  columns: gridColumns.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        exportFormRef.value = formValues ?? {};
        return await getAlbumCommentListApi({
          orderBy: 'comment_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          show_user: true,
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

const [BatchModal, batchModalApi] = useVbenModal({
  connectedComponent: BatchExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumCommentInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const openBatchModal = (isUpdate?: boolean, row?: AlbumCommentInfo) => {
  batchModalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  batchModalApi.open();
};

function init() {
  query();
}

const exportData = async () => {
  await ExportFileApi(
    { ...exportFormRef.value, show_user: true },
    '广播剧评论.xlsx',
    '/album/comment/export',
  );
};

const deleteComment = async (item: AlbumCommentInfo) => {
  const dele = await deleteAlbumCommentApi({ ids: item?.comment_id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};

const recoverComment = async (item: AlbumCommentInfo) => {
  const recover = await recoverAlbumCommentApi(item.comment_id);
  if (recover) {
    message.success('恢复成功');
  } else {
    message.warning({
      content: '恢复失败',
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
            class="mr-2"
            @click="exportData"
            v-access:code="['album:comment:export']"
          >
            导出
          </Button>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['album:comment:save']"
          >
            新增评论
          </Button>
          <Button
            class="ml-2"
            @click="openBatchModal()"
            v-access:code="['album:comment:save']"
          >
            批量新增
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-recover"
            class="anticon"
            type="link"
            @click="recoverComment(row)"
            v-if="row.is_recover === 1"
          >
            内容恢复
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteComment(row)"
          >
            <Button
              key="list-album-comment-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:comment:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <BatchModal />
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
