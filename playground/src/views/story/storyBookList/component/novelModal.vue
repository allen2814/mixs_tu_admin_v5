<script lang="ts" setup>
import { h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createStoryBookListNovelApi, getStoryListApi } from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const story_id = ref<string>('');

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'ApiSelect',
      componentProps: () => ({
        afterFetch: (res: {
          items: { title: string; user_story_id: number }[];
        }) => {
          return (res.items ?? []).map((item) => ({
            label: item.title,
            value: item.user_story_id,
          }));
        },
        allowClear: true,
        api: getStoryListApi,
        filterOption: false,
        mode: 'multiple',
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          story_id.value = '';
        }, 500),
        onSearch: useDebounceFn((value: string) => {
          story_id.value = value;
        }, 500),
        params: (() => {
          const p: Record<string, unknown> = {
            search_key: story_id.value,
          };
          // 是否仅书架可见：1=是 不传 is_fav_read；2=否 传 is_fav_read: 2
          if (data.value?.row?.status === 2) {
            p.is_fav_read = 2;
          }
          return p;
        })(),
        placeholder: '请选择小说，支持多选',
        showSearch: true,
      }),
      fieldName: 'story_id',
      label: '关联小说',
      renderComponentContent: () => ({
        notFoundContent: fetching.value ? h(Spin) : undefined,
      }),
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
    if (isValid.valid) {
      const formData = await getValues();
      try {
        const story_ids = Array.isArray(formData.story_id)
          ? formData.story_id
          : [formData.story_id];
        await createStoryBookListNovelApi({
          story_ids,
          story_list_id: data.value.row?.id,
        });
        message.success('添加成功');
        modalApi.close();
        data.value.reload?.();
      } catch (error) {
        console.error(error);
      }
    }
  },
  onOpenChange: (isOpen: boolean) => {
    if (isOpen) {
      data.value = modalApi.getData<Record<string, any>>();
      setValues({ story_id: [] });
    }
  },
});
</script>

<template>
  <Modal destroy-on-close title="关联小说">
    <BaseForm class="mt-2" />
  </Modal>
</template>
