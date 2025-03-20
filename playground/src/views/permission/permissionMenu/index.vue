<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { PermissionMenuInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deletePermissionMenuApi, getPermissionMenuListApi } from '#/api';

import ExtraDrawer from './component/drawer.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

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
      query: async () => {
        const res = await getPermissionMenuListApi();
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
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openDrawer = (isUpdate?: boolean, row?: PermissionMenuInfo) => {
  drawerApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  drawerApi.open();
};

const deleteMenu = async (item: PermissionMenuInfo) => {
  const dele = await deletePermissionMenuApi({ ids: item?.id });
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
    <Card title="菜单列表">
      <template #extra>
        <Button
          type="primary"
          @click="openDrawer()"
          v-access:code="['system:menu:save']"
        >
          创建菜单
        </Button>
      </template>
      <Grid>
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
