<script lang="ts" setup>
import type { SystemCrontabInfo } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createSystemCrontabApi, updateSystemCrontabApi } from '#/api';

import { customSchemas, schemas } from '../formData';

const data = ref<any>({});

const schemaComputed = computed(() => {
  return data.value?.crontab_type === 'custom' ? customSchemas : schemas;
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: schemaComputed as any,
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
      const formData = (await getValues()) as SystemCrontabInfo;
      formData.crontab_type = data.value.crontab_type;
      try {
        await (data.value.isUpdate
          ? updateSystemCrontabApi(formData, data.value.row?.id)
          : createSystemCrontabApi(formData));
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
      if (init?.isUpdate) {
        let json: Record<string, any> = {};
        try {
          json = JSON.parse(init.row.parameter || '{}');
        } catch (error) {
          console.warn('参数解析失败，使用默认值:', error);
          json = {};
        }
        setValues({ ...init.row, max: json?.['-m'], min: json?.['-i'] });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑任务' : '创建任务';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
