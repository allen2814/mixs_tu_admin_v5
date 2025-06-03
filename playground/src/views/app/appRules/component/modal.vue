<script lang="ts" setup>
import type { AppRulesInfo } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAppRulesApi } from '#/api';

const data = ref<any>();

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
        maxlength: 32,
        showCount: true,
      },
      fieldName: 'title',
      label: '标题',
    },
    {
      component: 'Textarea',
      componentProps: {
        autosize: {
          maxRows: 8,
          minRows: 4,
        },
        maxlength: 100,
        showCount: true,
      },
      fieldName: 'alert',
      label: '内容',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '立即发送',
            value: 1,
          },
          {
            label: '定时发送',
            value: 8,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '发送状态',
      rules: 'required',
    },
    {
      component: 'Divider',
      fieldName: 'divider',
      label: '接收用户信息',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '全部用户',
            value: 'all',
          },
          {
            label: '指定用户',
            value: 'user',
          },
          {
            disabled: true,
            label: '条件用户',
            value: 'condition',
          },
        ],
      },
      defaultValue: 'all',
      fieldName: 'receiver_type',
      label: '接收用户群',
      labelWidth: 120,
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autosize: {
          maxRows: 8,
          minRows: 4,
        },
        placeholder: '请输入用户ID，多个用户ID用英文逗号分隔,最多1000个',
      },
      dependencies: {
        show(values) {
          return values.receiver_type === 'user';
        },
        triggerFields: ['receiver_type'],
      },
      fieldName: 'receiver_ids',
      label: '用户ID',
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
      const formData = (await getValues()) as AppRulesInfo;
      try {
        await createAppRulesApi(formData);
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
      setValues({
        ...init.row,
      });
    }
  },
});
</script>
<template>
  <Modal>
    <BaseForm class="mt-2" />
  </Modal>
</template>
