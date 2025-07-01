<script lang="ts" setup>
import type { DataNode } from 'ant-design-vue/es/tree';

import type { PermissionRoleInfo } from '../typings';

import { ref } from 'vue';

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
const selectKeys = ref<any[]>([]);
const selectKeys1 = ref<any[]>([]);
const treeFetch = async (params: { belong: string }) => {
  const res = await getPermissionRoleMenuListApi(params);
  permissionsRole.value = res;
};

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
      dependencies: {
        show: (values) => {
          return values.belong === API_VERSION_1;
        },
        triggerFields: ['belong'],
      },
      fieldName: 'menu_ids_1',
      label: '管理后台',
      modelPropName: 'modelValue',
    },
    {
      component: 'Input',
      dependencies: {
        show: (values) => {
          return values.belong === API_VERSION_2;
        },
        triggerFields: ['belong'],
      },
      fieldName: 'menu_ids_2',
      label: '数据后台',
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
      formData.menu_ids = [
        ...selectKeys.value.filter(Boolean),
        ...selectKeys1.value.filter(Boolean),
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
        // eslint-disable-next-line no-unused-vars
        const [_, keys] = await Promise.all([
          treeFetch({ belong: API_VERSION_1 }),
          getPermissionRoleUserApi(data.value.row?.id),
        ]);
        selectKeys.value = keys[0].menus.map((item: any) => item.id);
        selectKeys1.value = keys[0].menus.map((item: any) => item.id);
      } catch (error) {
        console.error(error);
      }
      setValues(data.value.row);
    }
  },
});

const handleSelectKeys = (value: any) => {
  selectKeys.value = value;
};
const handleSelectKeys1 = (value: any) => {
  selectKeys1.value = value;
};
</script>
<template>
  <Drawer title="菜单权限" class="w-[40%]" destroy-on-close>
    <BaseForm class="mt-2">
      <template #menu_ids_1="slotProps">
        <VbenTree
          :tree-data="permissionsRole"
          bordered
          value-field="id"
          label-field="label"
          multiple
          v-bind="slotProps"
          :model-value="selectKeys"
          :default-expanded-level="1"
          @update:model-value="handleSelectKeys"
        >
          <template #node="{ value }">
            <IconifyIcon v-if="value.icon" :icon="value.icon" />
            {{ value.label }}
          </template>
        </VbenTree>
      </template>
      <template #menu_ids_2="slotProps">
        <VbenTree
          :tree-data="permissionsRole"
          value-field="id"
          label-field="label"
          multiple
          bordered
          :default-expanded-level="1"
          v-bind="slotProps"
          :model-value="selectKeys1"
          @update:model-value="handleSelectKeys1"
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
