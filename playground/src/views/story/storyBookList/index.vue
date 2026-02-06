<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { StoryBookListInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteStoryBookListApi, getStoryBookListApi } from '#/api';

import AliasNameDrawer from './component/aliasNameDrawer.vue';
import BookListModal from './component/bookListModal.vue';
import NovelDrawer from './component/drawer.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<StoryBookListInfo> = {
  columns: columns(init),
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getStoryBookListApi({
          orderBy: 'id',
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
  connectedComponent: BookListModal,
});

const openModal = (isUpdate?: boolean, row?: StoryBookListInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteBookList = async (item: StoryBookListInfo) => {
  const res = await deleteStoryBookListApi({ ids: item?.id });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: NovelDrawer,
});

const openDrawer = (row: StoryBookListInfo) => {
  drawerApi.setData({
    reload: query,
    row,
  });
  drawerApi.open();
};

const [PromotionDrawer, promotionDrawerApi] = useVbenDrawer({
  connectedComponent: AliasNameDrawer,
});

const openPromotionDrawer = (row: StoryBookListInfo) => {
  promotionDrawerApi.setData({
    reload: query,
    row,
  });
  promotionDrawerApi.open();
};

function init() {
  query();
}
</script>

<template>
  <div class="p-2">
    <Grid>
      <template #toolbar-tools>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['novel:story_list_info:save']"
        >
          新增书单
        </Button>
      </template>
      <template #action="{ row }">
        <div>
          <Button
            key="list-story-book-list-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['novel:story_list_info:update']"
          >
            书单编辑
          </Button>
          <Button
            key="list-story-book-list-novel"
            class="anticon"
            type="link"
            @click="openDrawer(row)"
          >
            小说管理
          </Button>
        </div>
        <div>
          <Button
            key="list-story-book-list-spread-sound"
            class="anticon"
            type="link"
            @click="openPromotionDrawer(row)"
          >
            推广词
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteBookList(row)"
          >
            <Button
              key="list-story-book-list-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['novel:story_list_info:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </div>
      </template>
    </Grid>
    <Modal />
    <Drawer />
    <PromotionDrawer />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
