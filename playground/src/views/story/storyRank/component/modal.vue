<script lang="ts" setup>
import type { UnifiedSearchHotInfo } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createStoryRankApi, updateStoryRankApi } from '#/api';

const data = ref<any>({});

const sche = computed(() => data.value.item?.schemas || []);

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: sche as any,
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
      const formData = (await getValues()) as UnifiedSearchHotInfo;
      const params = { ...data.value.item?.params, ...formData };
      try {
        const path = data.value.isUpdate
          ? data.value.item?.editUrl
          : data.value.item?.createUrl;
        await (data.value.isUpdate
          ? updateStoryRankApi(
              params,
              data.value.row?.[data.value.item?.rowKey],
              path,
            )
          : createStoryRankApi(params, path));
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
  const { isUpdate, item } = data.value;
  return isUpdate ? `编辑${item?.tab}` : `创建${item?.tab}`;
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
