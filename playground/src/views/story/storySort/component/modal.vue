<script lang="ts" setup>
import type { StorySortInfo } from '../typings';

import type { BaseSelectMap } from '#/views/common/typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createStorySortApi,
  getStorySortListApi,
  updateStorySortApi,
} from '#/api';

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
      component: 'ApiSelect',
      componentProps: {
        afterFetch: (data: BaseSelectMap[]) => {
          return data.map((item: BaseSelectMap) => ({
            label: item.name,
            value: item.id,
          }));
        },
        api: getStorySortListApi,
      },
      fieldName: 'parent_id',
      label: '小说分类',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'name',
      label: '名称',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        allowClear: true,
        max: 100,
        min: 0,
      },
      defaultValue: 1,
      fieldName: 'sort_order',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        showCount: true,
      },
      fieldName: 'remark',
      label: '备注',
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
        const sortInfo: StorySortInfo = {
          intro: formData.intro,
          name: formData.name,
          parent_id: formData.parent_id,
          sort_order: formData.sort_order,
        };
        await (data.value.isUpdate
          ? updateStorySortApi(sortInfo, data.value.row?.id)
          : createStorySortApi(sortInfo));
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
          parent_id: init.row?.parent_id || undefined,
        });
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
