<script lang="ts" setup>
import type { Dayjs } from 'dayjs';

import type {
  AlbumCommentFormData,
  BatchAlbumCommentFormData,
} from '../typings';

import type { AlbumInfo, AlbumSound } from '#/views/album/albumAlbum/typings';

import { h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createBatchAlbumCommentApi,
  getAlbumListApi,
  getAlbumSoundListApi,
} from '#/api';
import UploadFile from '#/views/common/upload/uploadFile.vue';

const data = ref<any>({});
const fetching = ref(false);
const album_id = ref<string>('');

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
      label: '评论数量',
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
          params: { album_id: formModel.album_id },
          showSearch: true,
        };
      },
      fieldName: 'album_sound_id',
      label: '评论章节',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'DatePicker',
      componentProps: {
        disabledDate: (current: Dayjs) => {
          return current && current > dayjs();
        },
        showTime: true,
      },
      dependencies: {
        show: (e: Partial<AlbumCommentFormData>) => {
          return e.date_type === '3';
        },
        triggerFields: ['date_type'],
      },
      fieldName: 'date',
      label: '选择时间',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        disabledDate: (current: Dayjs) => {
          return current && current > dayjs();
        },
        format: 'YYYY-MM-DD HH:mm:ss',
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'date_range',
      label: '评论时间',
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
        await createBatchAlbumCommentApi(formData as BatchAlbumCommentFormData);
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
  <Modal destroy-on-close title="新增评论">
    <div class="flex justify-center">
      <div class="pl-15 pr-10 pt-4 text-sm text-gray-400">
        请勿上传
        <span class="text-red-500"> 低质量、重复、涉黄涉政 </span>
        的评论
      </div>
    </div>
    <BaseForm class="mt-2 pt-4" />
  </Modal>
</template>
