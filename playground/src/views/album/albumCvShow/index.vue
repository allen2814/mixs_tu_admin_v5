<script setup lang="ts">
import type { AlbumCvH5Info } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumCvH5Api, getAlbumCvH5ListApi } from '#/api';

import ExtraDrawer from './component/drawer.vue';
import { columns } from './tableData';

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
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
