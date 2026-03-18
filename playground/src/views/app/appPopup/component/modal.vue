<script lang="ts" setup>
import type { PopconfirmFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAppPopconfirmApi, updateAppPopconfirmApi } from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

import { PublishPosition } from '../typings';

const data = ref<Record<string, any>>({});
const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.image ? [{ url: row?.image }] : [];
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
      fieldName: 'title',
      label: '弹窗名称',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'image',
        fileList: fileImageList,
        path: 'manage/app/popconfirm',
        size: 5,
        title: '弹窗图片',
      },
      disabledOnChangeListener: false,
      fieldName: 'image',
      label: '图片地址',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '底部', value: PublishPosition.Bottom },
          { label: '居中', value: PublishPosition.Center },
        ],
      },
      fieldName: 'publish_position',
      label: '弹出位置',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: { min: 0 },
      defaultValue: 0,
      fieldName: 'duration',
      label: '弹出间隔(秒)',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: { min: 0 },
      defaultValue: 1,
      fieldName: 'limit',
      label: '单日弹出次数上限',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: { min: 0 },
      defaultValue: 0,
      fieldName: 'platform',
      label: '手机系统',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'show_route',
      label: '展示路由',
    },
    {
      component: 'Input',
      fieldName: 'redirect_route',
      label: '跳转路由',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '只弹新用户', value: 1 },
          { label: '排除新用户', value: 2 },
          { label: '全部用户', value: 3 },
        ],
      },
      fieldName: 'user_select',
      label: '用户筛选',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '1=剧集VIP,2=小说VIP,3=SVIP，多选英文逗号分割',
      },
      fieldName: 'vip_exclude',
      label: '排除VIP用户群',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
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
      const formData = (await getValues()) as PopconfirmFormData;
      try {
        await (data.value.isUpdate
          ? updateAppPopconfirmApi(formData, data.value.row?.id)
          : createAppPopconfirmApi(formData));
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
  return isUpdate ? '编辑弹窗' : '新增弹窗';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
