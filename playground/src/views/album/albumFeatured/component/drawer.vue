<script lang="ts" setup>
import type { AlbumFeaturedItem, AlbumFeaturedTreeRootInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { h, ref } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm, Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumFeaturedItemApi, getAlbumFeaturedItemListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';

import FeatureExtraModal from './featuredModal.vue';

const data = ref<any>();
const fieldComputed = (type: number) => {
  const text = {
    1: '关联剧集',
    2: '关联小说',
    3: '关联音乐',
    5: '关联课程',
    7: '关联漫剧',
  }[type as number];
  const field = [
    {
      field: 'album_name',
      ifShow: true,
      title: text,
    },
    {
      field: 'sound_name',
      ifShow: data.value?.type === 1 || data.value?.type === 7,
      title: data.value?.type === 7 ? '关联选集' : '关联音频',
    },
  ].filter((item) => item.ifShow);
  return [
    {
      field: 'category_name',
      title: '所属分类',
    },
    ...field,
    {
      cellRender: {
        name: 'CellImage',
      },
      field: 'thumb_url',
      title: '图片',
      width: '10%',
    },
    {
      field: 'status',
      slots: {
        default: ({ row }: { row: AlbumFeaturedItem }) => {
          const text = row.status === 1 ? '正常' : '关闭';
          const color = row.status === 1 ? 'green' : 'red';
          return h(Tag, { color }, () => text);
        },
      },
      title: '状态',
    },
    {
      field: 'description',
      title: '备注',
      width: '20%',
    },
    {
      field: 'date',
      slots: {
        default: ({ row }: { row: AlbumFeaturedItem }) => {
          return h('div', { class: 'text-center' }, [
            h('div', {}, [
              h('span', { class: 'text-gray-400' }, '生效时间: '),
              h('span', { class: 'whitespace-pre-wrap' }, row.start_time),
            ]),
            h('div', {}, [
              h('span', { class: 'text-gray-400' }, '失效时间: '),
              h('span', { class: 'whitespace-pre-wrap' }, row.end_time),
            ]),
          ]);
        },
      },
      title: '有效时间',
      width: '16%',
    },
    {
      field: 'sort_order',
      slots: { default: 'edit_num' },
      title: '排序',
      width: '12%',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: '15%',
    },
  ];
};
const gridOptions = ref<VxeGridProps<AlbumFeaturedTreeRootInfo>>({
  columns: [],
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAlbumFeaturedItemListApi({
          category_id: data.value.row.id,
          orderBy: 'sort_order',
          orderType: 'asc',
          page: page.currentPage,
          pageSize: page.pageSize,
          type: data.value.type,
        });
      },
    },
  },
  showHeader: true,
});

const [Grid, { query }] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<AlbumFeaturedTreeRootInfo>,
});

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    data.value.reload?.();
    drawerApi.close();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const init = drawerApi.getData<Record<string, any>>();
      data.value = init;
      gridOptions.value.columns = fieldComputed(
        data.value.type,
      ) as VxeGridProps<AlbumFeaturedTreeRootInfo>['columns'];
    }
  },
});
const deleteFeaturedItem = async (row: AlbumFeaturedTreeRootInfo) => {
  const res = await deleteAlbumFeaturedItemApi({ ids: row.id });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};
const [Modal, modalApi] = useVbenModal({
  connectedComponent: FeatureExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumFeaturedTreeRootInfo) => {
  modalApi.setData({
    category_id: data.value.row.id,
    isUpdate,
    reload: query,
    row,
    sign: data.value.row.sign,
    type: data.value.type,
  });
  modalApi.open();
};
</script>
<template>
  <Drawer title="推荐位" class="w-[75%]" destroy-on-close>
    <template #extra>
      <Button
        style="margin-right: 40px"
        type="primary"
        @click="openModal()"
        v-access:code="['featured:rec:save']"
      >
        创建
      </Button>
    </template>
    <div>
      <Grid>
        <template #edit_num="{ row }">
          <EditableSort
            :access-code="['featured:category:sort']"
            :id="row.id"
            path="/featured/category/update"
            field="sort_order"
            :query="query"
            :row="row"
          />
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-featured-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['featured:rec:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteFeaturedItem(row)"
          >
            <Button
              key="list-album-featured-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['featured:rec:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </div>
  </Drawer>
  <Modal />
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
