<script lang="ts" setup>
import type { StoryInfo } from '../typings';

import type { UserUserInfo } from '#/views/user/userUser/typings';

import { h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { getUserUserListApi, updateStoryFeeApi } from '#/api';

const data = ref<any>({});
const user_id = ref<number>(0);
const fetching = ref<boolean>(false);

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
        precision: 2,
        step: 0.01,
      },
      fieldName: 'fee_amount',
      label: '稿费金额',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        format: 'YYYY-MM',
        valueFormat: 'YYYY-MM',
      },
      fieldName: 'fee_date',
      label: '月份',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: UserUserInfo[]) => {
            return data?.map((item: UserUserInfo) => ({
              label: item?.lable,
              value: item?.user_id,
            }));
          },
          allowClear: true,
          api: getUserUserListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            user_id.value = 0;
          }, 500),
          onSearch: useDebounceFn((e: number) => {
            user_id.value = e;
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
      const formData = (await getValues()) as StoryInfo;
      try {
        await updateStoryFeeApi(data.value.row?.user_story_id, formData);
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
  <Modal destroy-on-close title="稿费编辑" class="w-[30%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
