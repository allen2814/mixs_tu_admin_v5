<script lang="ts" setup>
import type { AlbumFeaturedTreeRootInfo } from '../typings';

import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAlbumFeaturedApi,
  getAlbumFeaturedListApi,
  updateAlbumFeaturedApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const parent_id = ref<string>('');

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'ApiTreeSelect',
      componentProps: () => {
        return {
          afterFetch: (data: AlbumFeaturedTreeRootInfo[]) => {
            return data.map((item: AlbumFeaturedTreeRootInfo) => ({
              label: item.name,
              value: item.id,
              children: Array.isArray(item.children)
                ? item.children.map((child) => ({
                    label: child.name,
                    value: child.id,
                  }))
                : [],
            }));
          },
          api: getAlbumFeaturedListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onSearch: useDebounceFn((value: string) => {
            parent_id.value = value;
          }, 500),
          params: {
            search_key: parent_id.value,
            type: data.value.type,
          },
          showSearch: true,
        };
      },
      fieldName: 'parent_id',
      label: '上级分类',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '分类名称',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'recommend_text',
      label: '推荐语',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'sign',
      label: '分类标识',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 1,
      fieldName: 'sort_order',
      label: '排序',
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
      const formData = (await getValues()) as AlbumFeaturedTreeRootInfo;
      formData.type = data.value.type;
      try {
        await (data.value.isUpdate
          ? updateAlbumFeaturedApi(formData, data.value.row?.id)
          : createAlbumFeaturedApi(formData));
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
  const { isUpdate } = data.value;
  return isUpdate ? '编辑推荐位' : '创建推荐位';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
