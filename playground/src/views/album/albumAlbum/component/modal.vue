<script lang="ts" setup>
import type { AlbumFormData } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAlbumApi, updateAlbumApi } from '#/api';

import { createAlbumSchema } from '../formData';

const data = ref<any>({});

const [BaseForm, { getValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['cron_rule', ['cron_rule_date', 'cron_rule_time'], null],
    ['series', ['series_parent', 'series_alias'], null],
  ],
  layout: 'horizontal',
  schema: createAlbumSchema(data.value.isUpdate),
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
      const formData = await getValues();
      try {
        const params = {
          album: { status: 0 },
          info: formData,
          ...formData,
        } as AlbumFormData;
        // const omitParams = pick(params, ['info', 'album']); // 如果需要过滤提交数据时可用
        await (data.value.isUpdaye
          ? updateAlbumApi(params, data.value.row?.id)
          : createAlbumApi(params));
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
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑广播剧' : '创建广播剧';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[35%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
