<script setup lang="ts">
import { computed, ref } from 'vue';

import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { createAlbumDistributionApi, updateAlbumDistributionApi } from '#/api';

const data = ref<any>();

const schemas = computed(() => {
  return [
    {
      fieldName: 'product_id',
      label: '名称',
    },
    {
      component: 'Input',
      fieldName: 'alias_name',
      label: '别名词',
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
  fieldMappingTime: [['period', ['period_year', 'period_month'], null]],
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
      const formData = await getValues();
      const params = {
        ...formData,
        product_id: data.value.product_id,
        spread_type: data.value.spread_type,
      };
      try {
        await (data.value.isUpdate
          ? updateAlbumDistributionApi(data.value.row.id, params)
          : createAlbumDistributionApi(params));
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
</script>

<template>
  <Modal destroy-on-close title="新增别名">
    <BaseForm class="mt-2">
      <template #product_id>
        <span>{{ data.name }}</span>
      </template>
    </BaseForm>
  </Modal>
</template>
