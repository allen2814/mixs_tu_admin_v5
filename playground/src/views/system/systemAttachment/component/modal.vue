<script lang="ts" setup>
import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fileImageList = computed(() => {
  return [];
});

const [BaseForm, { setValues, validate }] = useVbenForm({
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
        placeholder: '如：manage/attachment',
      },
      fieldName: 'path',
      label: '地址',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: (values: any) => {
        return {
          filed: 'image',
          fileList: fileImageList.value,
          path: values?.path,
          size: 15,
          type: 2,
        };
      },
      disabledOnChangeListener: false,
      fieldName: 'image',
      label: '图片上传',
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
    // 重置表单
    setValues({
      image: '',
      path: '',
    });
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      // 图片上传已经通过 uploadApiByItem 自动处理，这里只需要刷新列表
      message.success('上传成功');
      modalApi.close();
      // 重置表单
      setValues({
        image: '',
        path: '',
      });
      data.value.reload?.();
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      setValues({
        image: '',
        path: '',
      });
    }
  },
});

const titleMap = computed(() => {
  return '上传附件';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
