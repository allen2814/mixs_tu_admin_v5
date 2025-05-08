<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { StorySortInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteStorySortApi, getStorySortListApi } from '#/api';

import ExtraDrawer from './component/drawer.vue';
import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<StorySortInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getStorySortListApi({
          orderBy: 'sort_order',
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

const openModal = (isUpdate?: boolean, row?: StorySortInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteSort = async (item: StorySortInfo) => {
  const dele = await deleteStorySortApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openDrawer = (row?: StorySortInfo) => {
  drawerApi.setData({
    reload: query,
    row,
  });
  drawerApi.open();
};
</script>

<template>
  <div class="p-2">
    <Card title="分类列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['social:story:sort:save']"
        >
          创建分类
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-story-sort-view"
            class="anticon"
            type="link"
            @click="openDrawer(row)"
          >
            编辑标签
          </Button>
          <Button
            key="list-story-sort-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['social:story:sort:update']"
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
            <Button
              key="list-story-sort-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['social:story:sort:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Card>
    <Modal />
    <Drawer />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
