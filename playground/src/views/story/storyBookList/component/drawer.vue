<script lang="ts" setup>
import type { StoryBookListInfo, StoryBookListNovelItem } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteStoryBookListNovelApi,
  getStoryBookListNovelListApi,
} from '#/api';

import NovelModal from './novelModal.vue';

const data = ref<{ reload?: () => Promise<void>; row?: StoryBookListInfo }>();

const gridOptions = ref<VxeGridProps<StoryBookListNovelItem>>({
  columns: [
    {
      field: 'story.title',
      title: '小说名',
    },
    {
      field: 'story.user_story_id',
      title: '小说ID',
    },
    {
      field: 'created_at',
      title: '创建时间',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ],
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        if (!data.value?.row?.id)
          return {
            pageInfo: { currentPage: 1, total: 0, totalPage: 0 },
            items: [],
          };
        return await getStoryBookListNovelListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          story_list_id: data.value.row.id,
        });
      },
    },
  },
  showHeader: true,
});

const [Grid, { query }] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<StoryBookListNovelItem>,
});

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value?.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    data.value?.reload?.();
    drawerApi.close();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      data.value = drawerApi.getData<{
        reload: () => Promise<void>;
        row: StoryBookListInfo;
      }>();
    }
  },
});

const [Modal, modalApi] = useVbenModal({
  connectedComponent: NovelModal,
});

const openNovelModal = () => {
  modalApi.setData({
    reload: query,
    row: data.value?.row,
  });
  modalApi.open();
};
const deleteNovel = async (row: StoryBookListNovelItem) => {
  const res = await deleteStoryBookListNovelApi({ ids: row.id });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({ content: '删除失败' });
  }
  query();
};
</script>

<template>
  <Drawer
    :title="`小说管理 - ${data?.row?.title ?? ''}`"
    class="w-[75%]"
    destroy-on-close
  >
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button type="primary" @click="openNovelModal()"> 新增 </Button>
        </template>
        <template #action="{ row }">
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @confirm="deleteNovel(row)"
          >
            <Button class="anticon" type="link" danger> 删除 </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
  </Drawer>
  <Modal />
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
