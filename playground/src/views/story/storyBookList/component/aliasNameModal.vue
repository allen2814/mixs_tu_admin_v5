<script lang="ts" setup>
import type { AliasNameItem, StoryBookListInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { checkAliasNameApi, saveAliasNameApi, updateAliasNameApi } from '#/api';

const data = ref<{
  editRow?: AliasNameItem;
  reload?: () => Promise<void>;
  row?: StoryBookListInfo;
}>({});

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
      componentProps: { placeholder: '请输入推广词' },
      fieldName: 'alias_name',
      label: '推广词',
      rules: 'required',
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
    if (!isValid.valid) return;
    const formData = await getValues();
    const product_id = data.value.row?.id;
    if (product_id === null) {
      message.warning('缺少书单信息');
      return;
    }
    try {
      const checkRes = await checkAliasNameApi({
        alias_name: formData.alias_name,
      });
      if (checkRes?.repeated) {
        message.warning('该推广词已存在，请使用其他推广词');
        return;
      }
      if (data.value.editRow?.id) {
        await updateAliasNameApi(data.value.editRow?.id, {
          alias_name: formData.alias_name,
        });
        message.success('编辑成功');
      } else {
        await saveAliasNameApi({
          alias_name: formData.alias_name,
          product_id,
        });
        message.success('添加成功');
      }
      modalApi.close();
      data.value.reload?.();
    } catch (error) {
      console.error(error);
    }
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      data.value = modalApi.getData<typeof data.value>();
      setValues({
        alias_name: data.value.editRow?.alias_name ?? '',
        product_id: data.value.row?.id,
      });
    }
  },
});
</script>

<template>
  <Modal :title="data?.isUpdate ? '编辑推广词' : '新增推广词'" destroy-on-close>
    <BaseForm class="mt-2" />
  </Modal>
</template>
