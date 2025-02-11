<script lang="ts" setup>
import type { UserFeedbackFormData } from '../typings';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateFeedbackApi } from '#/api';

const data = ref<any>({});

const [BaseForm, { getValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 25, minRows: 3 },
        maxlength: 500,
        showCount: true,
      },
      fieldName: 'content',
      label: '回复内容',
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
      const formData = (await getValues()) as UserFeedbackFormData;
      try {
        await updateFeedbackApi(
          formData,
          data.value.row?.system_user_feedback_id,
        );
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
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="回复反馈">
    <BaseForm class="mt-2" />
  </Modal>
</template>
