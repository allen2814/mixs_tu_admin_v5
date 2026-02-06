<script lang="ts" setup>
import type { AliasNameItem, StoryBookListInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAliasNameApi, getAliasNameListApi } from '#/api';

import AliasNameModal from './aliasNameModal.vue';

const data = ref<{ reload?: () => Promise<void>; row?: StoryBookListInfo }>();

const gridOptions = ref<VxeGridProps<AliasNameItem>>({
  columns: [
    {
      field: 'alias_name',
      title: '推广词',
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
        return await getAliasNameListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          product_id: data.value.row.id,
        });
      },
    },
  },
  showHeader: true,
});

const [Grid, { query }] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<AliasNameItem>,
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
  connectedComponent: AliasNameModal,
});

const openModal = (isUpdate?: boolean, editRow?: AliasNameItem) => {
  modalApi.setData({
    editRow,
    isUpdate,
    reload: query,
    row: data.value?.row,
  });
  modalApi.open();
};

const deleteAlias = async (row: AliasNameItem) => {
  const res = await deleteAliasNameApi({ ids: row.id });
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
    :title="`推广词 - ${data?.row?.title ?? ''}`"
    class="w-[75%]"
    destroy-on-close
  >
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button type="primary" @click="openModal()"> 新增 </Button>
        </template>
        <template #action="{ row }">
          <Button class="anticon" type="link" @click="openModal(true, row)">
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @confirm="deleteAlias(row)"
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
