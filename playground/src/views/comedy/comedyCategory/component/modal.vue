<script lang="ts" setup>
import type { ComedyCategoryFormData } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createComedyCategoryApi, updateComedyCategoryApi } from '#/api';

import { COMEDY_CATEGORY_TYPE_OPTIONS } from '../formData';

const data = ref<Record<string, any>>({});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Select',
      componentProps: () => ({
        disabled: data.value.isUpdate || data.value.defaultCategoryId !== null,
        options: COMEDY_CATEGORY_TYPE_OPTIONS,
        placeholder: '请选择分类类型',
      }),
      fieldName: 'category_id',
      label: '分类类型',
      rules: 'selectRequired',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入分类名称',
      },
      fieldName: 'name',
      label: '分类名称',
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
    if (!isValid.valid) return;
    const formData = (await getValues()) as ComedyCategoryFormData;
    const category_id = Number(formData.category_id);
    try {
      await (data.value.isUpdate
        ? updateComedyCategoryApi({
            category_id,
            id: data.value.row?.id,
            name: formData.name,
          })
        : createComedyCategoryApi({
            category_id,
            name: formData.name,
          }));
      message.success('操作成功');
      modalApi.close();
    } catch (error) {
      console.error(error);
    } finally {
      data.value.reload?.();
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      if (init.isUpdate && init.row) {
        setValues({
          category_id: init.row.category_id,
          name: init.row.name,
        });
      } else {
        setValues({
          category_id: init.defaultCategoryId,
          name: '',
        });
      }
    }
  },
});

const titleMap = computed(() =>
  data.value.isUpdate ? '编辑分类' : '新增分类',
);
</script>

<template>
  <Modal destroy-on-close :title="titleMap" class="w-[480px]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
