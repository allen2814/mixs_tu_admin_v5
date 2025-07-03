<script lang="ts" setup>
import type { DataNode } from 'ant-design-vue/es/tree';

import type { PermissionRoleInfo } from '../typings';

import { computed, reactive, ref } from 'vue';

import { useVbenDrawer, VbenTree } from '@vben/common-ui';
import { API_VERSION_1, API_VERSION_2 } from '@vben/constants';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  getPermissionRoleMenuListApi,
  getPermissionRoleUserApi,
  updateMenuPermissionApi,
} from '#/api';

const data = ref<any>();
const permissionsRole = ref<DataNode[]>([]);
const currentBelong = ref(API_VERSION_1);

// 使用reactive存储不同归属的选择数据
const selectKeysMap = reactive<Record<string, any[]>>({
  [API_VERSION_1]: [],
  [API_VERSION_2]: [],
});

const treeFetch = async (params: { belong: string }) => {
  const res = await getPermissionRoleMenuListApi(params);
  permissionsRole.value = res;
};

const currentSelectKeys = computed({
  get: () => selectKeysMap[currentBelong.value] || [],
  set: (value) => {
    selectKeysMap[currentBelong.value] = value;
  },
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      componentProps: {
        disabled: true,
      },
      fieldName: 'name',
      label: '角色名称',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        disabled: true,
      },
      fieldName: 'code',
      label: '角色值',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        onChange: (e: any) => {
          currentBelong.value = e?.target?.value;
          treeFetch({ belong: e?.target?.value });
        },
        options: [
          { label: '管理后台', value: API_VERSION_1 },
          { label: '数据后台', value: API_VERSION_2 },
        ],
      },
      defaultValue: '1',
      fieldName: 'belong',
      label: '归属',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'menu_tree',
      label: '菜单权限',
      modelPropName: 'modelValue',
    },
  ],
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value.reload?.();
    drawerApi.close();
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as PermissionRoleInfo;
      // 合并两边的选择数据
      formData.menu_ids = [
        ...(selectKeysMap[API_VERSION_1] || []).filter(Boolean),
        ...(selectKeysMap[API_VERSION_2] || []).filter(Boolean),
      ];
      formData.menu_ids_1 = undefined;
      formData.menu_ids_2 = undefined;
      try {
        await updateMenuPermissionApi(data.value.row?.id, formData);
        message.success('操作成功');
        drawerApi.close();
      } catch (error) {
        console.error(error);
      } finally {
        data.value.reload?.();
      }
    }
  },
  async onOpenChange(isOpen: boolean) {
    if (isOpen) {
      data.value = drawerApi.getData<Record<string, any>>();
      try {
        // 同时获取两边的菜单数据和角色权限数据
        const [menuData1, menuData2, keys] = await Promise.all([
          getPermissionRoleMenuListApi({ belong: API_VERSION_1 }),
          getPermissionRoleMenuListApi({ belong: API_VERSION_2 }),
          getPermissionRoleUserApi(data.value.row?.id),
        ]);

        // 获取角色拥有的所有菜单ID
        const roleMenuIds = new Set(keys[0].menus.map((item: any) => item.id));

        // 获取管理后台的所有菜单ID
        const menuIds1 = getAllMenuIds(menuData1);
        // 获取数据后台的所有菜单ID
        const menuIds2 = getAllMenuIds(menuData2);

        // 初始化选择：每边只选择该归属下角色拥有的菜单
        selectKeysMap[API_VERSION_1] = menuIds1.filter((id: any) =>
          roleMenuIds.has(id),
        );
        selectKeysMap[API_VERSION_2] = menuIds2.filter((id: any) =>
          roleMenuIds.has(id),
        );

        // 设置默认显示管理后台的菜单
        permissionsRole.value = menuData1;
      } catch (error) {
        console.error(error);
      }
      setValues(data.value.row);
    }
  },
});

const handleSelectKeys = (value: any) => {
  currentSelectKeys.value = value;
};

// 递归获取所有菜单ID的辅助函数
const getAllMenuIds = (menus: any[]): any[] => {
  const ids: any[] = [];
  menus.forEach((menu) => {
    ids.push(menu.id);
    if (menu.children && menu.children.length > 0) {
      ids.push(...getAllMenuIds(menu.children));
    }
  });
  return ids;
};
</script>
<template>
  <Drawer title="菜单权限" class="w-[40%]" destroy-on-close>
    <BaseForm class="mt-2">
      <template #menu_tree="slotProps">
        <VbenTree
          :tree-data="permissionsRole"
          bordered
          value-field="id"
          label-field="label"
          multiple
          v-bind="slotProps"
          :model-value="currentSelectKeys"
          :default-expanded-level="1"
          @update:model-value="handleSelectKeys"
        >
          <template #node="{ value }">
            <IconifyIcon v-if="value.icon" :icon="value.icon" />
            {{ value.label }}
          </template>
        </VbenTree>
      </template>
    </BaseForm>
  </Drawer>
</template>
