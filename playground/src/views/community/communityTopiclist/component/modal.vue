<script lang="ts" setup>
import type { CommunityTopicInfo } from '#/views/community/communityTopiclist/typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createCommunityTopiclistApi,
  updateCommunityTopiclistApi,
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
      component: 'Input',
      componentProps: {
        allowClear: true,
        maxLength: 20,
        showCount: true,
      },
      fieldName: 'name',
      label: '话题',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        maxLength: 100,
        showCount: true,
      },
      fieldName: 'content',
      label: '话题描述',
    },
    {
      component: 'Switch',
      componentProps: {
        checkedChildren: '是',
        checkedValue: 1,
        class: 'w-auto',
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      defaultValue: 0,
      fieldName: 'is_top',
      label: '是否置顶',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 2,
      },
      defaultValue: 2,
      dependencies: {
        show: (e: Partial<CommunityTopicInfo>) => {
          return e.is_top === 1;
        },
        triggerFields: ['is_top'],
      },
      fieldName: 'sort_order',
      label: '置顶排序',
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
      const formData = (await getValues()) as CommunityTopicInfo;
      try {
        await (data.value.isUpdate
          ? updateCommunityTopiclistApi(formData, data.value.row?.id)
          : createCommunityTopiclistApi(formData));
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
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑话题列表' : '创建话题列表';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
