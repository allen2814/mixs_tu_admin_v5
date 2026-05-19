<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { PermissionMenuInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deletePermissionMenuApi, getPermissionMenuListApi } from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';

import ExtraDrawer from './component/drawer.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const props = defineProps<{ belong: number | string }>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<PermissionMenuInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getPermissionMenuListApi({
          belong: props.belong,
          page: page.currentPage,
          pageSize: page.pageSize,
        });
        return {
          pageInfo: {
            total: res.length,
          },
          items: res,
        };
      },
    },
  },
  treeConfig: {
    rowField: 'id',
    showLine: true,
    childrenField: 'children',
  },
};
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openDrawer = (isUpdate?: boolean, row?: PermissionMenuInfo) => {
  drawerApi.setData({
    belong: props.belong,
    isUpdate,
    reload: gridApi.query,
    row,
  });
  drawerApi.open();
};

// 组件激活时（keep-alive 切换回来时）重新请求数据
const reloadOnTabChange = createTabTableReload(gridApi);
useActivatedReload(gridApi);

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});

const deleteMenu = async (item: PermissionMenuInfo) => {
  const dele = await deletePermissionMenuApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  gridApi.query();
};
</script>

<template>
  <Grid>
    <template #toolbar-tools>
      <Button
        type="primary"
        @click="openDrawer()"
        v-access:code="['system:menu:save']"
      >
        创建菜单
      </Button>
    </template>
    <template #action="{ row }">
      <Button
        key="list-permission-menu-update"
        class="anticon"
        type="link"
        @click="openDrawer(true, row)"
        v-access:code="['system:menu:update']"
      >
        编辑
      </Button>
      <Popconfirm
        cancel-text="否"
        ok-text="是"
        title="确认删除吗？"
        @cancel="() => {}"
        @confirm="deleteMenu(row)"
      >
        <Button
          key="list-permission-menu-delete"
          class="anticon"
          type="link"
          danger
          v-access:code="['system:menu:delete']"
        >
          删除
        </Button>
      </Popconfirm>
    </template>
  </Grid>
  <Drawer />
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
