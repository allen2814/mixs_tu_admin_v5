<script setup lang="ts">
import type { CopyrightInfo } from './typings';

import { computed, h, ref } from 'vue';

import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { getCreatorListApi, updateCopyrightAlbumCreatorApi } from '#/api';

const data = ref<any>();
const fetching = ref(false);
const user_id = ref<string>('');

const schemas = computed(() => {
  return [
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: {
            items: { user_id: number; user_name: string }[];
          }) => {
            return data.items.map(
              (item: { user_id: number; user_name: string }) => ({
                label: item.user_name,
                value: item.user_id,
              }),
            );
          },
          allowClear: true,
          api: getCreatorListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            user_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            user_id.value = value;
          }, 500),
          params: {
            search_key: user_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'user_id',
      label: '关联创作者',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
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
});
const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as CopyrightInfo;
      try {
        await updateCopyrightAlbumCreatorApi(formData, data.value.row?.type_id);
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
  <Modal destroy-on-close title="编辑关联创作者">
    <BaseForm class="mt-2" />
  </Modal>
</template>
