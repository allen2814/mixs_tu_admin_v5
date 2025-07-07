<script lang="ts" setup>
import type { SystemRedeemInfo } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createSystemRedeemApi, updateSystemRedeemApi } from '#/api';

import { schemas, updateSchemas } from '../formData';

const data = ref<any>({});

const schemasFilter = computed(() => {
  return data.value.isUpdate
    ? [
        ...(schemas?.schema?.filter(
          (it) => !['total', 'type'].includes(it?.fieldName),
        ) || []),
        ...(updateSchemas?.schema || []),
      ]
    : schemas?.schema;
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: schemasFilter as any,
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
      const formData = (await getValues()) as SystemRedeemInfo;
      try {
        await (data.value.isUpdate
          ? updateSystemRedeemApi(formData, data.value.row?.id)
          : createSystemRedeemApi(formData));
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
        setValues(init.row);
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑分类' : '创建分类';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
