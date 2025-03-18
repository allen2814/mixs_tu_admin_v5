<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { PermissionRoleInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, Card } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getPermissionRoleListApi } from '#/api';

import MenuExtraDrawer from './component/drawer.vue';
import ExtraModal from './component/modal.vue';
import { filterSchema, formSchema, permissionSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<PermissionRoleInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getPermissionRoleListApi({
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
const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: MenuExtraDrawer,
});
const openDrawer = (row: PermissionRoleInfo) => {
  drawerApi.setData({
    reload: query,
    row,
  });
  drawerApi.open();
};

const openModal = (
  isUpdate?: boolean,
  row?: PermissionRoleInfo,
  schema?: any,
) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
    schema,
  });
  modalApi.open();
};
</script>

<template>
  <div class="p-2">
    <Card title="角色列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal(false, undefined, formSchema)"
          v-access:code="['system:role:create']"
        >
          创建角色
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <template v-if="row.code !== 'superAdmin'">
            <Button
              key="list-permission-role-update"
              class="anticon"
              type="text"
              @click="openModal(true, row, formSchema)"
              v-access:code="['system:role:update']"
            >
              编辑
            </Button>
            <Button
              key="list-permission-role-menu"
              class="anticon"
              type="text"
              @click="openDrawer(row)"
              v-access:code="['system:role:menuPermission']"
            >
              菜单权限
            </Button>
            <Button
              key="list-permission-role-data"
              class="anticon"
              type="text"
              @click="openModal(true, row, permissionSchema)"
              v-access:code="['system:role:dataPermission']"
            >
              数据权限
            </Button>
          </template>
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
