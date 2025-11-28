<script lang="ts" setup>
import type { Dayjs } from 'dayjs';

import type { AlbumInfo } from '../../albumAlbum/typings';
import type { AlbumCvInfo } from '../../albumCv/typings';
import type { AlbumCvtheaterFormData } from '../typings';

import { computed, h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import { getAlbumCvListApi, getAlbumListApi } from '#/api';
import {
  createAlbumCvtheaterApi,
  updateAlbumCvtheaterApi,
} from '#/api/album/albumCvtheater';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fetching = ref(false);
const cv_id = ref<string>('');
const album_id = ref<string>('');

const fileList = computed(() => {
  const { row } = data.value;
  return row?.image_url ? [{ url: row?.image_url }] : [];
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['between_time', ['start_time', 'end_time'], 'YYYY-MM-DD HH:mm:ss'],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'image_url',
        fileList,
        path: 'manage/album/cvtheater/cover',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'image_url',
      label: 'CV图',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumCvInfo[] }) => {
            return data.items?.map((item: AlbumCvInfo) => ({
              label: item?.info?.nickname,
              value: item?.cv_id,
            }));
          },
          allowClear: true,
          api: getAlbumCvListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onChange: () => {
            setValues({
              album_ids: [],
            });
          },
          onClear: useDebounceFn(() => {
            cv_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            cv_id.value = value;
          }, 500),
          params: {
            nickname: cv_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'cv_id',
      label: 'Cv',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: (values) => {
        if (!values.cv_id) {
          return {
            options: [],
          };
        }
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
          mode: 'multiple',
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            album_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            album_id.value = value;
          }, 500),
          params: {
            cv_id: values.cv_id,
            keyword: album_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'album_ids',
      label: '剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '启用',
            value: 1,
          },
          {
            label: '禁用',
            value: 2,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        disabledDate: (current: Dayjs) => {
          return current && current < dayjs();
        },
        format: 'YYYY-MM-DD HH:mm',
        showTime: true,
      },
      fieldName: 'between_time',
      label: '时间范围',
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
      const formData = (await getValues()) as AlbumCvtheaterFormData;
      try {
        await (data.value.isUpdate
          ? updateAlbumCvtheaterApi(formData, data.value.row?.id)
          : createAlbumCvtheaterApi(formData));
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
      if (data.value.isUpdate) {
        setValues({
          ...init.row,
          album_ids: init.row.album_id,
          between_time: [dayjs(init.row.start_time), dayjs(init.row.end_time)],
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑Cv剧场' : '创建Cv剧场';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
