<script lang="ts" setup>
import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  storyMenuCreateApi,
  storyMenuSortApi,
  storyMenuUpdateApi,
} from '#/api';

const data = ref<any>({});
const confirmLoading = ref(false);

const isAllowDelete = computed(() => {
  return [
    {
      component: 'Input',
      fieldName: 'title',
      label: '标题',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      fieldName: 'sort',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '上架', value: 1 },
          { label: '下架', value: 2 },
        ].filter((item) => {
          return data.value.isAllowDelete || item.value === 2;
        }),
      },
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '免费', value: 1 },
          { label: '收费', value: 2 },
        ],
      },
      fieldName: 'is_free',
      label: '是否免费',
      rules: 'required',
    },
  ];
}) as any;

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: isAllowDelete,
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
      const params = {
        ...formData,
        content: undefined,
        id: data.value.id,
        story_id: Number(data.value.user_story_id),
      };
      try {
        await (data.value.isUpdate
          ? storyMenuUpdateApi(params, data.value.id)
          : storyMenuCreateApi(params));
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
        setValues(init);
        return;
      }
      const res = await storyMenuSortApi(init.user_story_id);
      setValues({ sort: res.sort + 1 });
    }
  },
});
</script>
<template>
  <Modal
    :confirm-loading="confirmLoading"
    class="w-[40%]"
    destroy-on-close
    title="小说内容"
  >
    <BaseForm />
  </Modal>
</template>
