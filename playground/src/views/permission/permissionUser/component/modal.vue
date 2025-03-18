<script lang="ts" setup>
import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createPermissionUserApi,
  getPermissionDeptListApi,
  getPermissionPostListApi,
  getPermissionRoleListApi,
  updatePermissionUserApi,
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
      component: 'Input',
      fieldName: 'username',
      label: '用户名',
      rules: 'required',
    },
    {
      component: 'InputPassword',
      fieldName: 'password',
      label: '密码',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: { id: number; name: string }[] }) => {
            return data.items?.map((item: { id: number; name: string }) => ({
              label: item?.name,
              value: item?.id,
            }));
          },
          api: getPermissionRoleListApi,
          immediate: true,
          mode: 'multiple',
        };
      },
      fieldName: 'role_ids',
      label: '角色',
      rules: 'required',
    },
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
          multiple: true,
          notFoundContent: fetching.value ? undefined : null,
        };
      },
      fieldName: 'dept_ids',
      label: '所属部门',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'nickname',
      label: '昵称',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { id: number; name: string }[]) => {
            return data?.map((item: { id: number; name: string }) => ({
              label: item?.name,
              value: item?.id,
            }));
          },
          api: getPermissionPostListApi,
          immediate: true,
          mode: 'multiple',
        };
      },
      fieldName: 'post_ids',
      label: '所属岗位',
    },
    {
      component: 'InputNumber',
      fieldName: 'phone',
      label: '手机',
    },

    {
      component: 'Input',
      fieldName: 'email',
      label: '邮箱',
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
          ? updatePermissionUserApi(formData, data.value.row?.id)
          : createPermissionUserApi(formData));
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
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑账号' : '创建账号';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
