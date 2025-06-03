<script setup lang="ts">
import type { CopyrightInfo } from './typings';

import { computed, ref } from 'vue';

import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { updateCopyrightAlbumNameApi } from '#/api';

const data = ref<any>();

const schemas = computed(() => {
  return [
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入剧集名称',
      },
      fieldName: 'name',
      label: '剧集名称',
      rules: 'required',
    },
  ];
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: schemas as any,
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});
const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as CopyrightInfo;
      try {
        await updateCopyrightAlbumNameApi(formData, data.value.row?.type_id);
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
      setValues(init.row);
    }
  },
});
</script>

<template>
  <Modal destroy-on-close title="编辑剧集名称">
    <BaseForm class="mt-2" />
  </Modal>
</template>
