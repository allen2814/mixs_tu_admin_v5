<script lang="ts" setup>
import type { SelectProps } from 'ant-design-vue';

import type { SortInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createSortApi, getSortListApi, updateSortApi } from '#/api';

const data = ref<any>({});
const parentList = ref<SelectProps[]>([]);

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
      componentProps: {
        allowClear: true,
        options: parentList,
        placeholder: '请选择',
        showSearch: true,
      },
      fieldName: 'parent_id',
      label: '上级分类',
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
        const sortInfo: SortInfo = {
          intro: formData.intro,
          name: formData.name,
          parent_id: formData.parent_id,
          sort_order: formData.sort_order,
        };
        await (data.value.isUpdaye
          ? updateSortApi(sortInfo, data.value.row?.id)
          : createSortApi(sortInfo));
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
      const res = await getSortListApi({});
      parentList.value = res.map((it) => ({ label: it.name, value: it.id }));
      const find = res.find((it) => it.id === init.row?.parent_id);
      setValues({
        ...init.row,
        parent_id: find ? find?.parent_id : undefined,
      });
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="编辑">
    <BaseForm class="mt-10" />
  </Modal>
</template>
