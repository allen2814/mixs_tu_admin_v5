<script lang="ts" setup>
import type { StoryBookListInfo } from '../typings';

import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createStoryBookListApi,
  getStorySortListApi,
  getUserUserListApi,
  updateStoryBookListApi,
} from '#/api';

const fetching = ref(false);
const user_id = ref<string>('');
const STATUS_OPTIONS = [
  { label: '是', value: 1 },
  { label: '否', value: 2 },
];

const data = ref<any>({});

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
      componentProps: {
        allowClear: true,
        placeholder: '请输入书单名称',
      },
      fieldName: 'title',
      label: '名称',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        placeholder: '请输入书单简介',
        showCount: true,
      },
      fieldName: 'remark',
      label: '简介',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { name: string; user_id: number }[]) => {
            return data.map((item: { name: string; user_id: number }) => ({
              label: item.name,
              value: item.user_id,
            }));
          },
          allowClear: true,
          api: getUserUserListApi,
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
      label: '用户',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: {
        afterFetch: (res: { items?: { id: number; name: string }[] }) => {
          const items = Array.isArray(res) ? res : (res?.items ?? []);
          return items.map((item) => ({
            label: item.name,
            value: item.id,
          }));
        },
        api: getStorySortListApi,
        placeholder: '请选择书单分类',
      },
      fieldName: 'sort_id',
      label: '书单分类',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: STATUS_OPTIONS,
      },
      fieldName: 'status',
      label: '是否仅书架',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 2 },
        ],
      },
      fieldName: 'is_rec',
      label: '是否推荐',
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
        const payload = {
          remark: formData.remark,
          sort_id: formData.sort_id,
          status: formData.status,
          title: formData.title,
          user_id: formData.user_id,
        };
        await (data.value.isUpdate
          ? updateStoryBookListApi(payload, data.value.row?.id)
          : createStoryBookListApi(payload));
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
      if (init.isUpdate && init.row) {
        const row = init.row as StoryBookListInfo;
        setValues({
          remark: row.remark ?? '',
          sort_id: row.sort_id,
          status: row.status ?? 1,
          title: row.title,
          user_id: row.user_id,
        });
      } else {
        setValues({
          remark: '',
          sort_id: undefined,
          status: 1,
          title: '',
          user_id: undefined,
        });
      }
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑书单' : '新增书单';
});
</script>

<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
