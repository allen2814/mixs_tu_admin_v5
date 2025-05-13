<script lang="ts" setup>
import type { PermissionMenuInfo } from '../typings';

import { computed, h, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createPermissionMenuApi,
  getPermissionMenuListApi,
  updatePermissionMenuApi,
} from '#/api';

const data = ref<any>();
const fetching = ref(false);

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'ApiTreeSelect',
      componentProps: () => {
        return {
          afterFetch: (data: any) => {
            return data.map((item: any) => ({
              label: item.name,
              value: item.id,
              children: Array.isArray(item.children)
                ? item.children.map((child: any) => ({
                    label: child.name,
                    value: child.id,
                  }))
                : [],
            }));
          },
          api: getPermissionMenuListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          params: { belong: data.value.belong },
        };
      },
      fieldName: 'parent_id',
      label: '上级菜单',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '菜单名称',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '菜单', value: 'M' },
          { label: '按钮', value: 'B' },
        ],
      },
      defaultValue: 'M',
      fieldName: 'type',
      label: '菜单类型',
      rules: 'required',
    },
    {
      component: 'IconPicker',
      dependencies: {
        show: (values) => {
          return values.type === 'M';
        },
        triggerFields: ['type'],
      },
      fieldName: 'icon',
      label: '图标',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'code',
      label: '权限标识',
      rules: 'required',
    },
    {
      component: 'Input',
      dependencies: {
        show: (values) => {
          return values.type === 'M';
        },
        triggerFields: ['type'],
      },
      fieldName: 'route',
      label: '路由地址',
      rules: 'required',
    },
    {
      component: 'Input',
      dependencies: {
        show: (values) => {
          return values.type === 'M';
        },
        triggerFields: ['type'],
      },
      fieldName: 'component',
      label: '视图组件',
    },
    {
      component: 'InputNumber',
      defaultValue: 1,
      dependencies: {
        show: (values) => {
          return values.type === 'M';
        },
        triggerFields: ['type'],
      },
      fieldName: 'sort',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 2 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 2,
      dependencies: {
        show: (values) => {
          return values.type === 'M';
        },
        triggerFields: ['type'],
      },
      fieldName: 'is_hidden',
      label: '隐藏',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'Textarea',
      fieldName: 'remark',
      label: '备注',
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
      const formData = (await getValues()) as PermissionMenuInfo;
      if (formData.type === 'M') {
        formData.restful = 2;
      }
      formData.belong = data.value.belong;
      try {
        await (data.value.isUpdate
          ? updatePermissionMenuApi(formData, data.value.row?.id)
          : createPermissionMenuApi(formData));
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
      const init = drawerApi.getData<Record<string, any>>();
      data.value = init;
      if (init.isUpdate) {
        setValues(init.row);
      }
    }
  },
});
const titleMap = computed(() => {
  if (!data.value) return '';
  const { isUpdate } = data.value;
  return isUpdate ? '编辑菜单' : '创建菜单';
});
</script>
<template>
  <Drawer :title="titleMap" class="w-[40%]" destroy-on-close>
    <BaseForm class="mt-2" />
  </Drawer>
</template>
