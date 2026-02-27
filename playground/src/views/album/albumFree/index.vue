<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AlbumLimittheaterInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm, Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumLimittheaterApi, getAlbumLimittheaterListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';
import TagsMoreModal from '#/views/components/TagsMoreModal.vue';

import { filterSchema } from '../albumLimittheater/formData';
import ExtraModal from './component/modal.vue';
import { columns } from './tableData';

const [TagsMoreModalComp, tagsMoreModalApi] = useVbenModal({
  connectedComponent: TagsMoreModal,
});
const openTagsMoreModal = (tags: string[], title = '全部') => {
  tagsMoreModalApi.setData({ tags, title });
  tagsMoreModalApi.open();
};
function getDisplayList(list: string[] | undefined) {
  const arr = Array.isArray(list) ? list : [];
  return arr.length > 5 ? arr.slice(0, 5) : arr;
}
function hasMoreTags(list: string[] | undefined) {
  return Array.isArray(list) && list.length > 5;
}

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
          type: 2,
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
        <template #album_names="{ row }">
          <div
            v-if="Array.isArray(row.album_names) && row.album_names.length > 0"
            class="flex flex-wrap items-center gap-x-2 gap-y-1"
          >
            <Tag
              v-for="(name, index) in getDisplayList(row.album_names)"
              :key="index"
              class="!mr-0"
              color="blue"
            >
              {{ name }}
            </Tag>
            <Button
              v-if="hasMoreTags(row.album_names)"
              type="link"
              class="!h-auto !p-0 text-xs"
              @click.stop="openTagsMoreModal(row.album_names, '剧集名')"
            >
              查看更多
            </Button>
          </div>
        </template>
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
    <TagsMoreModalComp />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
