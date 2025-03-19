<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { getPlatformUserListApi, storyNoticeApi } from '#/api';
import Tinymce from '#/views/components/tinymce.vue';

const data = ref<any>({});
const confirmLoading = ref(false);

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '通知',
            value: 1,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'type',
      label: '类型',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'title',
      label: '标题',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: {
        afterFetch: (data: { id: number; name: string }[]) => {
          if (!Array.isArray(data)) {
            return [];
          }
          return data.map((item: { id: number; name: string }) => ({
            label: item.name,
            value: item.id,
          }));
        },
        api: getPlatformUserListApi,
        immediate: true,
        mode: 'multiple',
        params: { platform_type: 2 },
      },
      fieldName: 'users',
      label: '接收者',
      rules: 'required',
    },
    {
      component: 'Textarea',
      fieldName: 'content',
      label: '内容',
      rules: 'required',
    },
    {
      component: 'Textarea',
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
      const { isUpdate, user_id } = data.value;
      const params = {
        ...formData,
        platform_type: 2,
        users: isUpdate ? [user_id] : formData.users,
      };
      try {
        await storyNoticeApi(params);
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
          ...init,
          users: [init.row.user_id],
        });
      }
    }
  },
});
</script>
<template>
  <Modal
    :confirm-loading="confirmLoading"
    class="w-[40%]"
    destroy-on-close
    title="发送消息"
  >
    <BaseForm>
      <template #content>
        <div>
          <Tinymce />
        </div>
      </template>
    </BaseForm>
  </Modal>
</template>
