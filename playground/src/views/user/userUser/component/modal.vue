<script lang="ts" setup>
import type { UserUserFormData } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal, z } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createUserUserApi, updateUserUserApi } from '#/api';

const data = ref<any>({});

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
        allowClear: true,
        maxLength: 30,
      },
      fieldName: 'nickname',
      label: '昵称',
      rules: z.string().max(30, '昵称长度不能超过30个字符'),
    },
    {
      component: 'InputNumber',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'name',
      label: '手机号',
      rules: z.coerce.string().regex(/^1[3-9]\d{9}$/, '号码格式不正确'),
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autosize: { maxRows: 6, minRows: 4 },
        showCount: true,
      },
      fieldName: 'sign',
      label: '签名',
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
      const formData = (await getValues()) as UserUserFormData;
      try {
        await (data.value.isUpdate
          ? updateUserUserApi(formData, data.value.row?.user_id)
          : createUserUserApi(formData));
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
      setValues({
        ...init.row,
      });
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑用户' : '创建用户';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
