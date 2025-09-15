<script lang="ts" setup>
import type { AlbumCommentLibraryFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAlbumCommentLibraryApi } from '#/api';
import UploadFile from '#/views/common/upload/uploadFile.vue';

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
      component: 'RadioGroup',
      componentProps: () => {
        return {
          options: [
            {
              label: '手动添加',
              value: 1,
            },
            {
              label: '批量添加',
              value: 2,
            },
          ],
        };
      },
      defaultValue: 1,
      fieldName: 'type',
      label: '添加方式',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 12, minRows: 6 },
        placeholder: '请输入评论内容，每行一个评论，最多200行',
        showCount: true,
      },
      dependencies: {
        show: (e: Partial<AlbumCommentLibraryFormData>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      fieldName: 'content',
      label: '评论内容',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['.xlsx'],
        filed: 'content_file',
        params: {
          storage_mode: '1',
        },
        path: '/system/uploadFile',
        service: true,
      },
      dependencies: {
        show: (e: Partial<AlbumCommentLibraryFormData>) => {
          return e.type === 2;
        },
        triggerFields: ['type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'content_file',
      label: '评论内容',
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
      const formData = await getValues();
      try {
        await createAlbumCommentLibraryApi(
          formData as AlbumCommentLibraryFormData,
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
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑评论库' : '创建评论库';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
