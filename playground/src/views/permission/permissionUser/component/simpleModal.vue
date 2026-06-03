<script lang="ts" setup>
import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createPermissionUserApi } from '#/api';

// 生成随机密码
function generateRandomPassword(): string {
  const chars =
    'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
  let password = '';
  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

const data = ref<any>({});
const isUpdate = ref(false);
const schemaComputed = computed(() => {
  return [
    {
      component: 'Input',
      fieldName: 'nickname',
      label: '班主任名称',
      rules: 'required',
    },

    {
      component: 'InputNumber',
      fieldName: 'phone',
      label: '手机',
      rules: 'required',
    },
  ];
});
const [BaseForm, { getValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: schemaComputed,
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
        formData.username = `th_${formData.phone}`;
        formData.password = generateRandomPassword();
        formData.role_ids = [24];
        formData.dept_ids = [19];
        formData.post_ids = [];
        await createPermissionUserApi(formData);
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
      isUpdate.value = init.isUpdate;
      data.value = init;
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="添加班主任账号">
    <BaseForm class="mt-2" />
  </Modal>
</template>
