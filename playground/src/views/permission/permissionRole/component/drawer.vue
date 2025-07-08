<script lang="ts" setup>
import type { DataNode } from 'ant-design-vue/es/tree';

import type { PermissionRoleInfo } from '../typings';

import { computed, reactive, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { API_VERSION_1, API_VERSION_2 } from '@vben/constants';

import { message, Tree } from 'ant-design-vue';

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
  // 转换为antd Tree组件需要的格式
  permissionsRole.value = convertToTreeData(res);

  // 如果当前归属还没有初始化选中状态，则初始化
  if (
    !selectKeysMap[params.belong] ||
    selectKeysMap[params.belong]?.length === 0
  ) {
    try {
      if (data.value?.row?.id) {
        const keys = await getPermissionRoleUserApi(data.value.row.id);
        if (keys?.[0]?.menus) {
          const roleMenuIds = new Set(
            keys[0]!.menus.map((item: any) => item.id),
          );
          const menuKeys = getAllMenuKeys(res);
          selectKeysMap[params.belong] = menuKeys.filter((key: string) =>
            roleMenuIds.has(key),
          );
        }
      }
    } catch (error) {
      console.error('Failed to initialize selection for', params.belong, error);
    }
  }
};

// 转换菜单数据为antd Tree组件格式的辅助函数
const convertToTreeData = (menus: any[]): DataNode[] => {
  return menus.map((menu) => ({
    key: menu.id,
    title: menu.label,
    children:
      menu.children && menu.children.length > 0
        ? convertToTreeData(menu.children)
        : undefined,
  }));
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
        ...(selectKeysMap[API_VERSION_1] || []),
        ...(selectKeysMap[API_VERSION_2] || []),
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

        const roleMenuIds = new Set(keys[0].menus.map((item: any) => item.id));
        // 获取管理后台的所有菜单key
        const menuKeys1 = getAllMenuKeys(menuData1);
        // 获取数据后台的所有菜单key
        const menuKeys2 = getAllMenuKeys(menuData2);
        // 初始化选择：每边只选择该归属下角色拥有的菜单
        selectKeysMap[API_VERSION_1] = menuKeys1.filter((key: string) =>
          roleMenuIds.has(key),
        );
        selectKeysMap[API_VERSION_2] = menuKeys2.filter((key: string) =>
          roleMenuIds.has(key),
        );

        // 设置默认显示管理后台的菜单
        permissionsRole.value = convertToTreeData(menuData1);
      } catch (error) {
        console.error(error);
      }
      setValues(data.value.row);
    }
  },
});

// 处理Tree选择变化
const handleSelectKeys = (value: any) => {
  currentSelectKeys.value = value;
};

// 递归获取所有菜单项的辅助函数（只返回key数组）
const getAllMenuKeys = (menus: any[]): string[] => {
  const keys: string[] = [];
  menus.forEach((menu) => {
    keys.push(menu.id);
    if (menu.children && menu.children.length > 0) {
      keys.push(...getAllMenuKeys(menu.children));
    }
  });
  return keys;
};
</script>
<template>
  <Drawer title="菜单权限" class="w-[40%]" destroy-on-close>
    <BaseForm class="mt-2">
      <template #menu_tree>
        <Tree
          :key="currentBelong"
          :tree-data="permissionsRole"
          checkable
          :checked-keys="currentSelectKeys"
          @check="handleSelectKeys"
        >
          <template #title="{ title }">
            {{ title }}
          </template>
        </Tree>
      </template>
    </BaseForm>
  </Drawer>
</template>
