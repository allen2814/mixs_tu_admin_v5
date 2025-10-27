<script setup lang="ts">
import type { AlbumCvInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumCvApi, getAlbumCvListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridColumns = computed(() => {
  return columns(init);
});

const gridOptions: VxeGridProps<AlbumCvInfo> = {
  columns: gridColumns.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAlbumCvListApi({
          orderBy: 'cv_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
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

const openModal = (isUpdate?: boolean, row?: AlbumCvInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

function init() {
  query();
}

const deleteCv = async (item: AlbumCvInfo) => {
  const dele = await deleteAlbumCvApi({ ids: item?.cv_id });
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
            v-access:code="['album:cv:save']"
          >
            新增CV
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-cv-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['album:cv:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteCv(row)"
          >
            <Button
              key="list-album-cv-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:cv:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
        <template #edit_num="{ row }">
          <EditableSort
            :access-code="['album:cv:update']"
            :id="row.cv_id"
            path="/featured/cv/updateCv"
            field="sort_order"
            :query="query"
            :row="row"
          />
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
