<script lang="ts" setup>
import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm, z } from '#/adapter/form';
import {
  createAppNotifyApi,
  getPlatformUserListApi,
  storyNoticeApi,
} from '#/api';
import WangEditor from '#/views/components/wangEditor.vue';

const data = ref<any>({});
const confirmLoading = ref(false);
const isUpdate = computed(() => data.value.isUpdate);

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
          {
            label: '主编公告',
            value: 2,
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
        disabled: isUpdate,
        immediate: true,
        mode: 'multiple',
        params: { platform_type: 2 },
      },
      dependencies: {
        show(values) {
          return values.type === 1;
        },
        triggerFields: ['type'],
      },
      fieldName: 'users',
      label: '接收者',
      rules: 'required',
    },
    {
      component: 'Textarea',
      fieldName: 'remark',
      label: '备注',
    },
    {
      component: markRaw(WangEditor),
      disabledOnChangeListener: false,
      fieldName: 'content',
      label: '内容',
      rules: z.string().refine((val: string) => {
        return val.length > 0;
      }, '内容不能为空'),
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
      // 计算30天后的时间，格式为 "YYYY-MM-DD HH:mm:ss"
      const expire_time = dayjs().add(30, 'day').format('YYYY-MM-DD HH:mm:ss');
      const params = {
        ...formData,
        platform_type: 2,
      };
      const type2Params = {
        ...formData,
        expire_time,
        message_type: 'notice',
        message_user_params: {
          receiver_type: 'all',
        },
        platform_type: 2,
        send_channel: [1],
        send_type: 'now',
        title: formData.title,
      };
      try {
        formData.type === 1
          ? await storyNoticeApi(params)
          : await createAppNotifyApi(type2Params);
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
    class="w-[55%]"
    destroy-on-close
    title="发送消息"
  >
    <BaseForm />
  </Modal>
</template>
