<script lang="ts" setup>
import type { BatchAlbumBarrageFormData } from '../typings';

import type { AlbumInfo, AlbumSound } from '#/views/album/albumAlbum/typings';

import { h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createBatchAlbumBarrageApi,
  getAlbumListApi,
  getAlbumSoundDurationApi,
  getAlbumSoundListApi,
} from '#/api';
import { formatSecondsToHMS } from '#/utils';
import UploadFile from '#/views/common/upload/uploadFile.vue';

const data = ref<any>({});
const fetching = ref(false);
const album_id = ref<string>('');
const max_duration = ref<string>('');
const [BaseForm, { getValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'InputNumber',
      componentProps: {
        max: 200,
        min: 1,
      },
      defaultValue: 10,
      fieldName: 'nums',
      label: '弹幕数量',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: `${item?.info?.name}${item?.info?.series_name}`,
              value: item?.info?.album_id,
            }));
          },
          allowClear: true,
          api: getAlbumListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            album_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            album_id.value = value;
          }, 500),
          params: {
            keyword: album_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'album_id',
      label: '剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        if (!formModel.album_id) {
          return {
            afterFetch: () => {
              return [];
            },
          };
        }
        return {
          afterFetch: (data: AlbumSound[]) => {
            return data.map((item: AlbumSound) => ({
              label: item.info?.name,
              value: item.info?.album_sound_id,
            }));
          },
          api: getAlbumSoundListApi,
          filterOption: false,
          immediate: false,
          notFoundContent: fetching.value ? undefined : null,
          onChange: async (value: number) => {
            const res = await getAlbumSoundDurationApi(value);
            max_duration.value = formatSecondsToHMS(res.seconds);
          },
          params: { album_id: formModel.album_id },
          showSearch: true,
        };
      },
      fieldName: 'album_sound_id',
      label: '章节',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'Input',
      componentProps: {
        disabled: true,
      },
      fieldName: 'max_duration',
      label: '最大时长',
    },
    {
      component: 'TimeRangePicker',
      componentProps: {
        format: 'HH:mm:ss',
        valueFormat: 'HH:mm:ss',
      },
      fieldName: 'position',
      label: '弹幕位置/秒',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['.xlsx'],
        filed: 'content',
        params: {
          storage_mode: '1',
        },
        path: '/system/uploadFile',
        service: true,
      },
      disabledOnChangeListener: false,
      fieldName: 'content',
      label: '弹幕内容',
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
        await createBatchAlbumBarrageApi(formData as BatchAlbumBarrageFormData);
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
  <Modal destroy-on-close title="新增弹幕">
    <div class="flex justify-center">
      <div class="pl-15 pr-10 pt-4 text-sm text-gray-400">
        请勿上传
        <span class="text-red-500"> 低质量、重复、涉黄涉政 </span>
        的弹幕
      </div>
    </div>
    <BaseForm class="mt-2 pt-4">
      <template #max_duration>
        <div class="text-sm text-gray-500">
          {{ max_duration }}
        </div>
      </template>
    </BaseForm>
  </Modal>
</template>
