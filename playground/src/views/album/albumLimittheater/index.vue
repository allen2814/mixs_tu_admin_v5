<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AlbumLimittheaterInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumLimittheaterApi, getAlbumLimittheaterListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';

import { filterSchema } from '../albumLimittheater/formData';
import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  fieldMappingTime: [
    ['date', ['start_date', 'end_date'], 'YYYY-MM-DD HH:mm:ss'],
  ],
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AlbumLimittheaterInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAlbumLimittheaterListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          type: 1,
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

const openModal = (isUpdate?: boolean, row?: AlbumLimittheaterInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteCvtheater = async (item: AlbumLimittheaterInfo) => {
  const dele = await deleteAlbumLimittheaterApi({ ids: item?.id });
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
            v-access:code="['featured:cv:save']"
          >
            添加
          </Button>
        </template>
        <template #edit_num="{ row }">
          <EditableSort
            :access-code="['featured:cv:update']"
            :id="row.id"
            path="/featured/cv/updateCv"
            field="sort"
            :query="query"
            :row="row"
          />
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-cvtheater-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['featured:cv:update']"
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
              v-access:code="['featured:cv:delete']"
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
