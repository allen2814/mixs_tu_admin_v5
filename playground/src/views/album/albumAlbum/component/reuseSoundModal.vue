<script lang="ts" setup>
import type { AlbumInfo, AlbumSound } from '../typings';

import { h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  copyAlbumSoundApi,
  getAlbumListApi,
  getAlbumSoundListApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const album_id = ref<string>('');
const soundListCache = ref<AlbumSound[]>([]);

const [BaseForm, { getValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
  },
  layout: 'horizontal',
  schema: [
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
            soundListCache.value = [];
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
      fieldName: 'selected_album_id',
      label: '剧集ID',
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
        if (!formModel.selected_album_id) {
          return {
            afterFetch: () => {
              return [];
            },
          };
        }
        return {
          afterFetch: (data: AlbumSound[] | { items: AlbumSound[] }) => {
            const soundList = Array.isArray(data) ? data : data.items || [];
            soundListCache.value = soundList;
            return soundList.map((item: AlbumSound) => ({
              label: item.info?.name,
              value: item.info?.album_sound_id,
            }));
          },
          api: getAlbumSoundListApi,
          filterOption: false,
          immediate: false,
          mode: 'multiple',
          notFoundContent: fetching.value ? undefined : null,
          params: { album_id: formModel.selected_album_id },
          showSearch: true,
        };
      },
      fieldName: 'sound_ids',
      label: '选择音频',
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
      const formData = await getValues();
      try {
        await copyAlbumSoundApi({
          album_id: data.value?.album_id,
          sound_ids: formData.sound_ids,
        });
        message.success('复用音频成功');
        modalApi.close();
      } catch (error) {
        console.error(error);
        message.error('复用音频失败');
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
  <Modal destroy-on-close title="复用音频">
    <BaseForm class="mt-2" />
  </Modal>
</template>
