<script setup lang="ts">
import type { SortInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteSortApi, getSortListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { columns } from './data';

const gridOptions: VxeGridProps<SortInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getSortListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
        });
        return { pageInfo: { total: res.length }, items: res };
      },
    },
  },
};
const [Grid, { reload }] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: SortInfo) => {
  modalApi.setData({
    isUpdate,
    reload,
    row,
  });
  modalApi.open();
};

const deleteSort = async (item: SortInfo) => {
  const dele = await deleteSortApi({ id: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  reload();
};
</script>

<template>
  <div class="p-2">
    <Card title="分类列表">
      <template #extra>
        <Button type="primary" @click="openModal()"> 创建分类 </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteSort(row)"
          >
            <Button key="list-delete" class="anticon" type="link" danger>
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Card>
    <Drawer />
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
