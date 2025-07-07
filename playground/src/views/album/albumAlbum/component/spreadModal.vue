<script lang="ts" setup>
import type { AlbumRoleFormData, AlbumSpreadSoundInfo } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAlbumSpreadSoundApi, updateAlbumSpreadSoundApi } from '#/api';
import { spreadOptions } from '#/views/common/const';
import { formatDuration } from '#/views/common/upload/upload-utils';
import UploadFile from '#/views/common/upload/uploadFile.vue';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fileUrlList = computed(() => {
  const { row = {} } = data.value;
  return row?.url ? [{ url: row?.url }] : [];
});
const isUpdate = computed(() => {
  return data.value.isUpdate;
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [['cron_rule', ['cron_rule_date', 'cron_rule_time'], null]],
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      fieldName: 'title',
      label: '素材名称',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: spreadOptions,
      },
      defaultValue: 1,
      fieldName: 'type',
      label: '素材类型',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'url',
        fileList: fileUrlList,
        path: 'manage/album/material/cover',
      },
      dependencies: {
        show: (e: Partial<AlbumRoleFormData>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'url',
      label: '图片',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['audio/*', 'video/*', 'text/*'],
        filed: 'url',
        fileList: fileUrlList,
        isUpdate,
        onChange: (info: any) => formatDuration(info, setValues),
        path: 'manage/album/material/url',
      },
      dependencies: {
        show: (e: Partial<AlbumRoleFormData>) => {
          return e.type !== 1;
        },
        triggerFields: ['type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'url',
      label: '文件',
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
      const params = {
        album_id: data.value?.album_id,
        ...formData,
      } as AlbumSpreadSoundInfo;
      try {
        await (data.value.isUpdate
          ? updateAlbumSpreadSoundApi(params, data.value.row?.id)
          : createAlbumSpreadSoundApi(params));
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
</script>
<template>
  <Modal destroy-on-close title="上传素材" class="w-[30%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
