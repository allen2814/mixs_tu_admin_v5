<script setup lang="ts">
import type { Arrayable } from '@vueuse/core';
import type { ItemType, MenuProps } from 'ant-design-vue';
import type { DataNode } from 'ant-design-vue/es/tree';

import type { VbenFormProps } from '@vben/common-ui';
import type { Recordable } from '@vben/types';

import type { PermissionUserDept } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { onMounted, reactive, ref, VueElement } from 'vue';

import { useAccess } from '@vben/access';
import { ColPage, useVbenModal, VbenTree } from '@vben/common-ui';
import { Ellipsis, IconifyIcon } from '@vben/icons';

import {
  Button,
  Card,
  Input,
  Menu,
  message,
  Popconfirm,
  Popover,
  Spin,
} from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deletePermissionUserApi,
  getPermissionUserDeptListApi,
  getPermissionUserListApi,
  resetPasswordApi,
} from '#/api';

import ExtraModal from './component/modal.vue';
import SimpleModals from './component/simpleModal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const props = reactive({
  leftCollapsedWidth: 5,
  leftCollapsible: true,
  leftMaxWidth: 25,
  leftMinWidth: 20,
  leftWidth: 20,
  resizable: true,
  rightWidth: 75,
  splitHandle: false,
  splitLine: false,
});

const selectedKeys = ref<string[]>(['']); // 展开折叠
const selectedDept = ref<string>(''); // 选中部门
const inputValue = ref<string>('');
const loadingPermissions = ref<boolean>(false);
const permissions = ref<DataNode[]>([]);
function getItem(
  label: string | VueElement,
  key: string,
  icon?: any,
  children?: ItemType[],
  type?: 'group',
): ItemType {
  return {
    icon,
    key,
    label,
    type,
    children,
  } as ItemType;
}

const items: ItemType[] = reactive([
  getItem('展开全部', 'expandAll'),
  getItem('折叠全部', 'collapseAll'),
]);

const gridOptions: VxeGridProps<PermissionUserDept> = {
  columns: columns(() => {
    query();
  }),
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getPermissionUserListApi({
          dept_id: selectedDept.value,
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
const [SimpleModal, simpleModalApi] = useVbenModal({
  connectedComponent: SimpleModals,
});

const openModal = (isUpdate?: boolean, row?: PermissionUserDept) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const openSimpleModal = () => {
  simpleModalApi.open();
};

const deleteUser = async (item: PermissionUserDept) => {
  const dele = await deletePermissionUserApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};

const handleClick: MenuProps['onClick'] = (e: ItemType) => {
  // eslint-disable-next-line no-console
  console.log('click', e);
};

const handleSelect = (e: Arrayable<Recordable<any>>) => {
  selectedDept.value = Array.isArray(e) ? e[0] : e;
  query();
};

const handleChange = (e: Event) => {
  inputValue.value = (e.target as HTMLInputElement).value;
};

async function loadPermissions() {
  loadingPermissions.value = true;
  try {
    const res = (await getPermissionUserDeptListApi(
      {},
    )) as unknown as DataNode[];
    permissions.value = res;
    permissions.value.unshift({ id: '', key: '', label: '所有部门' });
  } finally {
    loadingPermissions.value = false;
  }
}

onMounted(() => {
  loadPermissions();
});

const resetPassword = async (row: PermissionUserDept) => {
  const res = await resetPasswordApi({ id: row.id });
  if (res) {
    message.success(`重置密码成功, 密码改为: ${res.password}`);
  }
};
const { hasAccessByRoles } = useAccess();
</script>

<template>
  <div class="p-2">
    <ColPage auto-content-height v-bind="props">
      <template #left="{ isCollapsed, expand }">
        <div v-if="isCollapsed" @click="expand">
          <Tooltip title="点击展开左侧">
            <Button shape="circle" type="primary">
              <template #icon>
                <IconifyIcon class="text-2xl" icon="bi:arrow-right" />
              </template>
            </Button>
          </Tooltip>
        </div>
        <Card title="部门列表" v-else>
          <template #extra>
            <div class="flex items-center gap-2">
              <Input
                placeholder="请输入部门名称"
                @change="handleChange"
                v-model:value="inputValue"
              />
              <Popover placement="bottom">
                <template #content>
                  <Menu
                    id="menu"
                    v-model:selected-keys="selectedKeys"
                    :items="items"
                    @click="handleClick"
                  />
                </template>
                <Ellipsis class="cursor-pointer" />
              </Popover>
            </div>
          </template>
          <Spin :spinning="loadingPermissions">
            <VbenTree
              :tree-data="permissions"
              bordered
              value-field="id"
              label-field="label"
              :default-expanded-level="1"
              :model-value="selectedDept"
              @update:model-value="handleSelect"
            >
              <template #node="{ value }">
                <IconifyIcon v-if="value.icon" :icon="value.icon" />
                {{ value.label }}
              </template>
            </VbenTree>
          </Spin>
        </Card>
      </template>
      <Card title="账号列表">
        <template #extra>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['system:user:save']"
            v-if="!hasAccessByRoles(['appMo'])"
          >
            创建账号
          </Button>
          <Button
            type="primary"
            @click="openSimpleModal()"
            v-if="hasAccessByRoles(['appMo'])"
          >
            添加班主任账号
          </Button>
        </template>
        <div class="h-[calc(100vh-280px)] overflow-auto">
          <Grid>
            <template #action="{ row }">
              <Popconfirm
                cancel-text="否"
                ok-text="是"
                title="确认重置密码吗？"
                @cancel="() => {}"
                @confirm="resetPassword(row)"
              >
                <Button
                  key="list-permission-user-reset-password"
                  class="anticon"
                  type="link"
                  v-access:code="['system:user:initUserPassword']"
                >
                  重置密码
                </Button>
              </Popconfirm>
              <Button
                key="list-permission-user-update"
                class="anticon"
                type="link"
                @click="openModal(true, row)"
                v-access:code="['system:user:update']"
              >
                编辑
              </Button>
              <Popconfirm
                cancel-text="否"
                ok-text="是"
                title="确认删除吗？"
                @cancel="() => {}"
                @confirm="deleteUser(row)"
              >
                <Button
                  key="list-permission-user-delete"
                  class="anticon"
                  type="link"
                  danger
                  v-access:code="['system:user:delete']"
                >
                  删除
                </Button>
              </Popconfirm>
            </template>
          </Grid>
        </div>
      </Card>
    </ColPage>
    <Modal />
    <SimpleModal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
#menu {
  border-inline-end: 0;
}

:deep(.vxe-table--main-wrapper) {
  max-height: none !important;
}
</style>
