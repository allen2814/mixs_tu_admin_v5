<script lang="ts" setup>
import type { Arrayable } from '@vueuse/core';
import type { DataNode } from 'ant-design-vue/es/tree';

import type { Recordable } from '@vben/types';

import type { PermissionRoleInfo } from '../typings';

import { ref } from 'vue';

import { useVbenDrawer, VbenTree } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  getPermissionRoleMenuListApi,
  getPermissionRoleUserApi,
  updateMenuPermissionApi,
} from '#/api';

const data = ref<any>();
const permissionsRole = ref<DataNode[]>([]);
const selectKeys = ref<Arrayable<Recordable<any>>>([]);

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
      component: 'Input',
      fieldName: 'menu_ids',
      label: '菜单列表',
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
      formData.menu_ids = selectKeys.value;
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
        const [res, keys] = await Promise.all([
          getPermissionRoleMenuListApi({}),
          getPermissionRoleUserApi(data.value.row?.id),
        ]);
        permissionsRole.value = res;
        selectKeys.value = keys[0].menus.map((item: any) => item.id);
      } catch (error) {
        console.error(error);
      }
      setValues(data.value.row);
    }
  },
});

const handleSelectKeys = (value: Arrayable<Recordable<any>>) => {
  selectKeys.value = value;
};
</script>
<template>
  <Drawer title="菜单权限" class="w-[40%]" destroy-on-close>
    <BaseForm class="mt-2">
      <template #menu_ids="slotProps">
        <VbenTree
          :tree-data="permissionsRole"
          value-field="id"
          label-field="label"
          multiple
          :default-expanded-level="1"
          v-bind="slotProps"
          :model-value="selectKeys"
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
