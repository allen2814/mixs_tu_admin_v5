<script lang="ts" setup>
import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createPermissionDeptApi,
  getPermissionDeptListApi,
  updatePermissionDeptApi,
} from '#/api';

const data = ref<any>({});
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
          api: getPermissionDeptListApi,
          notFoundContent: fetching.value ? undefined : null,
          params: { id: data.value.row?.id },
        };
      },
      fieldName: 'parent_id',
      label: '上级部门',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '部门名称',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'leader',
      label: '负责人',
    },
    {
      component: 'Input',
      fieldName: 'phone',
      label: '手机号',
    },
    {
      component: 'InputNumber',
      defaultValue: 1,
      fieldName: 'sort',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '停用', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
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

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as any;
      try {
        await (data.value.isUpdate
          ? updatePermissionDeptApi(formData, data.value.row?.id)
          : createPermissionDeptApi(formData));
        message.success('操作成功');
        modalApi.close();
      } catch (error) {
        console.error(error);
      } finally {
        data.value.reload?.();
      }
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      if (init.isUpdate) {
        setValues({
          ...init.row,
          parent_id: init.row?.parent_id || undefined,
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑部门' : '创建部门';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
