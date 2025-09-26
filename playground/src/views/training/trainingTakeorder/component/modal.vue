<script lang="ts" setup>
import type { TrainingTakeorderInfo } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createTrainingTakeorderApi, updateTrainingTakeorderApi } from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});

const fileList = computed(() => {
  const { row } = data.value;
  return row?.cover_url ? [{ url: row?.cover_url }] : [];
});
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
      },
      fieldName: 'title',
      label: '标题',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'cover_url',
        fileList,
        path: 'manage/training/takeorder/cover_url',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'cover_url',
      formItemClass: 'col-span-1',
      label: '封面',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '元',
        min: 0,
      },
      fieldName: 'price',
      label: '单价',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'author',
      label: '作者',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: {
          maxRows: 6,
          minRows: 4,
        },
        maxlength: 100,
        showCount: true,
      },
      fieldName: 'remark',
      label: '说明',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: {
          maxRows: 10,
          minRows: 4,
        },
        maxlength: 1000,
        showCount: true,
      },
      fieldName: 'text',
      label: '试音文稿',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'ad_target_url',
      label: '广告页跳转地址',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'word_limit_info',
      label: '字数要求',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'duration_info',
      label: '时长要求',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '低', value: 0 },
          { label: '中', value: 1 },
          { label: '高配', value: 2 },
        ],
      },
      fieldName: 'quality_info',
      label: '录制要求',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '不显示', value: 0 },
          { label: '显示', value: 1 },
        ],
      },
      fieldName: 'status',
      label: '是否显示',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      fieldName: 'sort',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'created_by',
      label: '创建者',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'updated_by',
      label: '更新者',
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
      const formData = (await getValues()) as TrainingTakeorderInfo;
      try {
        data.value.isUpdate
          ? updateTrainingTakeorderApi({ ...formData, id: data.value.row?.id })
          : createTrainingTakeorderApi(formData);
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
        setValues(init.row);
      }
    }
  },
  showConfirmButton: true,
});
</script>
<template>
  <Modal destroy-on-close title="创建接单" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
