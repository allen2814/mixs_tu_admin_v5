<script lang="ts" setup>
import type { AppRingtoneFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAppRingtoneApi,
  getAppRingtoneCategoryListApi,
  updateAppRingtoneApi,
} from '#/api';
import UploadFile from '#/views/common/upload/uploadFile.vue';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<Record<string, any>>({});
const coverImageList = computed(() => {
  const { row } = data.value;
  return row?.cover_image ? [{ url: row.cover_image }] : [];
});
const audioUrlList = computed(() => {
  const { row } = data.value;
  return row?.audio_url ? [{ url: row.audio_url }] : [];
});

// 音频上传：onChange 先收到时长(秒)，再收到音频地址；onFileChange 收到文件后填入文件大小和格式
const handleAudioChange = (
  info: number | string,
  setValues: (v: any) => void,
) => {
  if (typeof info === 'number' && !Number.isNaN(info)) {
    setValues({ duration: info });
  }
  if (typeof info === 'string') {
    setValues({ audio_url: info });
  }
};
const handleAudioFileChange = (file: File, setValues: (v: any) => void) => {
  setValues({
    file_format: (file.name.split('.').pop() || '').toLowerCase(),
    file_size: Math.round(file.size / 1024),
  });
};

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'ApiSelect',
      componentProps: {
        afterFetch: (list: any[]) => {
          const items = Array.isArray(list)
            ? list
            : ((list as any)?.items ?? []);
          return items.map((item: any) => ({
            label: item.name,
            value: item.id,
          }));
        },
        api: getAppRingtoneCategoryListApi,
        labelField: 'name',
        valueField: 'id',
      },
      fieldName: 'category_id',
      label: '关联分类',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '名称',
      rules: 'required',
    },
    {
      component: 'Textarea',
      fieldName: 'description',
      label: '描述',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'cover_image',
        fileList: coverImageList,
        path: 'manage/app/ringtone',
        size: 2,
        title: '封面图',
      },
      disabledOnChangeListener: false,
      fieldName: 'cover_image',
      label: '封面图',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'author',
      label: '作者名',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['audio/*'],
        fileList: audioUrlList,
        isUpdate: computed(() => data.value?.isUpdate),
        onChange: (info: number | string) => handleAudioChange(info, setValues),
        onFileChange: (file: File) => handleAudioFileChange(file, setValues),
        path: 'manage/app/ringtone/audio',
        service: false,
      },
      disabledOnChangeListener: false,
      fieldName: 'audio_url',
      label: '音频地址',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 0,
      fieldName: 'duration',
      label: '时长(秒)',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 0,
      fieldName: 'file_size',
      label: '文件大小(kb)',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'file_format',
      label: '文件格式',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 0,
      fieldName: 'sort_order',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '不启用', value: 0 },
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
      const formData = (await getValues()) as AppRingtoneFormData;
      try {
        await (data.value.isUpdate
          ? updateAppRingtoneApi(formData, data.value.row?.id)
          : createAppRingtoneApi(formData));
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
        setValues({ ...init.row });
      }
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑铃声' : '新增铃声';
});
</script>

<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
