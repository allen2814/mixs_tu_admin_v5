<script setup lang="ts">
import type { AlbumCvH5Info } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm, Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumCvH5Api, getAlbumCvH5ListApi } from '#/api';
import TagsMoreModal from '#/views/components/TagsMoreModal.vue';

import ExtraDrawer from './component/drawer.vue';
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

const gridOptions: VxeGridProps<AlbumCvH5Info> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAlbumCvH5ListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ gridOptions });

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openModal = (isUpdate?: boolean, row?: AlbumCvH5Info) => {
  drawerApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  drawerApi.open();
};

const deleteCvH5 = async (item: AlbumCvH5Info) => {
  const dele = await deleteAlbumCvH5Api({ ids: item?.id });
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
    <Card title="H5CV专场列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['featured:cv:save']"
        >
          新增H5CV专场
        </Button>
      </template>
      <Grid>
        <template #lead_album_name="{ row }">
          <div
            v-if="
              Array.isArray(row.lead_album_name) &&
              row.lead_album_name.length > 0
            "
            class="flex flex-wrap items-center gap-x-2 gap-y-1"
          >
            <Tag
              v-for="(name, index) in getDisplayList(row.lead_album_name)"
              :key="index"
              class="!mr-0"
              color="blue"
            >
              {{ name }}
            </Tag>
            <Button
              v-if="hasMoreTags(row.lead_album_name)"
              type="link"
              class="!h-auto !p-0 text-xs"
              @click.stop="openTagsMoreModal(row.lead_album_name, '主役剧集')"
            >
              查看更多
            </Button>
          </div>
        </template>
        <template #support_album_name="{ row }">
          <div
            v-if="
              Array.isArray(row.support_album_name) &&
              row.support_album_name.length > 0
            "
            class="flex flex-wrap items-center gap-x-2 gap-y-1"
          >
            <Tag
              v-for="(name, index) in getDisplayList(row.support_album_name)"
              :key="index"
              class="!mr-0"
              color="blue"
            >
              {{ name }}
            </Tag>
            <Button
              v-if="hasMoreTags(row.support_album_name)"
              type="link"
              class="!h-auto !p-0 text-xs"
              @click.stop="
                openTagsMoreModal(row.support_album_name, '协役剧集')
              "
            >
              查看更多
            </Button>
          </div>
        </template>
        <template #hot_album_name="{ row }">
          <div
            v-if="
              Array.isArray(row.hot_album_name) && row.hot_album_name.length > 0
            "
            class="flex flex-wrap items-center gap-x-2 gap-y-1"
          >
            <Tag
              v-for="(name, index) in getDisplayList(row.hot_album_name)"
              :key="index"
              class="!mr-0"
              color="blue"
            >
              {{ name }}
            </Tag>
            <Button
              v-if="hasMoreTags(row.hot_album_name)"
              type="link"
              class="!h-auto !p-0 text-xs"
              @click.stop="openTagsMoreModal(row.hot_album_name, '热播剧集')"
            >
              查看更多
            </Button>
          </div>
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
            @confirm="deleteCvH5(row)"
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
    </Card>
    <Drawer />
    <TagsMoreModalComp />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
