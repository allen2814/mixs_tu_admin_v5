<script lang="ts" setup>
import type { MusicAlbumFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createMusicAlbumApi, updateMusicAlbumApi } from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.img ? [{ url: row?.img }] : [];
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
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'img',
        fileList: fileImageList,
        height: 336,
        path: 'manage/music/album/cover',
        title: '标准图，正方形，尺寸为：336*336',
        width: 336,
      },
      disabledOnChangeListener: false,
      fieldName: 'img',
      label: '封面',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'published_at',
      label: '发布日期',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '专辑名称',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 5, minRows: 3 },
        maxlength: 300,
        showCount: true,
      },
      fieldName: 'intro',
      label: '简介',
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
      const formData = (await getValues()) as MusicAlbumFormData;
      try {
        await (data.value.isUpdate
          ? updateMusicAlbumApi(formData, data.value.row?.id)
          : createMusicAlbumApi(formData));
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
  return isUpdate ? '编辑专辑' : '创建专辑';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
