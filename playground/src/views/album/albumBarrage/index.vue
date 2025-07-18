<script setup lang="ts">
import type { AlbumBarrageInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useAccess } from '@vben/access';
import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteAlbumBarrageApi,
  getAlbumBarrageListApi,
  recoverAlbumBarrageApi,
} from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { hasAccessByCodes } = useAccess();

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
const gridOptions: VxeGridProps<AlbumBarrageInfo> = {
  columns: gridColumns.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAlbumBarrageListApi({
          orderBy: 'id',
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

function init() {
  query();
}

const openModal = (isUpdate?: boolean, row?: AlbumBarrageInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteBarrage = async (item: AlbumBarrageInfo) => {
  const dele = await deleteAlbumBarrageApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  init();
};

const recoverBarrage = async (item: AlbumBarrageInfo) => {
  const recover = await recoverAlbumBarrageApi(item.id);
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
            type="primary"
            @click="openModal()"
            v-access:code="['album:barrage:batch:save']"
          >
            批量新增
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-update"
            class="anticon"
            type="link"
            v-access:code="['album:barrage:update']"
            @click="recoverBarrage(row)"
            v-if="row.original_content"
          >
            内容恢复
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteBarrage(row)"
          >
            <Button
              key="list-album-barrage-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:barrage:delete']"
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
