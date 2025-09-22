<script lang="ts" setup>
import type { UserUserFormData } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal, z } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createUserUserApi, updateUserUserApi } from '#/api';
import Cropper from '#/components/Cropper/index.vue';

const data = ref<any>({});

const schema = computed(() => {
  const schemaArray = [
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
      fieldName: 'info.mobile',
      label: '手机号',
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          {
            label: '男',
            value: 1,
          },
          {
            label: '女',
            value: 0,
          },
        ],
      },
      fieldName: 'info.sex',
      label: '性别',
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
    {
      component: 'Input',
      fieldName: 'avatar',
      label: '头像',
    },
  ];
  return schemaArray;
}) as any;

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema,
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
        const promises: Promise<any>[] = [];
        if (data.value.isUpdate) {
          const userId = data.value.row?.user_id;
          const path = '/user/user/update';
          promises.push(updateUserUserApi(formData, userId, path));
        } else {
          promises.push(createUserUserApi(formData));
        }
        message.success('操作成功');
        modalApi.close();
      } catch (error) {
        console.error(error);
        message.error('操作失败');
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
          avatar: init.row.info.avatar,
          mobile: init.row.info.mobile,
          nickname: init.row.info.nickname,
          sign: init.row.info.sign,
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑用户' : '创建用户';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/2">
    <BaseForm class="mt-2">
      <template #avatar>
        <Cropper />
      </template>
    </BaseForm>
  </Modal>
</template>
