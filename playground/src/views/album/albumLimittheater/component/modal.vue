<script lang="ts" setup>
import type { AlbumInfo } from '../../albumAlbum/typings';
import type { AlbumLimittheaterInfo } from '../typings';

import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createAlbumLimittheaterApi,
  getAlbumListApi,
  updateAlbumLimittheaterApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const album_id = ref<string>('');
const album_ids = ref<any>();

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['between_time', ['start_date', 'end_date'], 'YYYY-MM-DD HH:mm:ss'],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD HH:mm:ss',
        showTime: true,
      },
      fieldName: 'between_time',
      label: '时间范围',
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
          mode: 'multiple',
          notFoundContent: fetching.value ? undefined : null,
          onChange: (value: any) => {
            if (value.length > 3) {
              message.warn('选择3个剧集');
            }
          },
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
      const formData = (await getValues()) as AlbumLimittheaterInfo;
      try {
        await (data.value.isUpdate
          ? updateAlbumLimittheaterApi(formData, data.value.row?.id)
          : createAlbumLimittheaterApi(formData));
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
        album_ids.value = init.row.album_id;
        setValues({
          ...init.row,
          between_time: [dayjs(init.row.start_date), dayjs(init.row.end_date)],
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑限时剧场' : '创建限时剧场';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[35%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
