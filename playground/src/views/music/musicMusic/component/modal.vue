<script lang="ts" setup>
import type { MusicAlbumInfo } from '../../musicAlbum/typings';
import type { MusicMusicInfo } from '../typings';

import { computed, h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createMusicMusicApi,
  getMusicAlbumListApi,
  getMusicSingerListApi,
  updateMusicMusicApi,
} from '#/api';
import TagsFields from '#/views/common/tag/modules/tagsFields.vue';
import UploadFile from '#/views/common/upload/uploadFile.vue';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fetching = ref(false);
const search_key = ref<string>('');

const tags = computed(() => {
  const { isUpdate, row } = data.value;
  if (!isUpdate) return [];
  return row?.info?.tags ? row?.info?.tags.split(',') : [];
});

const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.img ? [{ url: row?.img }] : [];
});

const fileUrlList = computed(() => {
  const { row } = data.value;
  if (!row?.url || !Array.isArray(row.url)) return [];
  return Array.isArray(row.url)
    ? [{ url: row?.url[0]?.url }]
    : [{ url: row?.url }];
});

const fileLrcList = computed(() => {
  const { row } = data.value;
  return row?.lyric ? [{ url: row?.lyric }] : [];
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
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      fieldName: 'audio_name',
      label: '音频名称',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: { id: number; name: string }[] }) => {
            return data.items?.map((item: { id: number; name: string }) => ({
              label: item?.name,
              value: item?.id,
            }));
          },
          api: getMusicSingerListApi,
          filterOption: false,
          immediate: true,
          mode: 'multiple',
        };
      },
      fieldName: 'singer_ids',
      label: '关联歌手',
    },
    {
      component: markRaw(TagsFields),
      componentProps: {
        defaultValue: tags,
      },
      disabledOnChangeListener: false,
      fieldName: 'singer_names',
      label: '新增歌手',
    },
    {
      component: 'InputNumber',
      fieldName: 'seconds',
      label: '时长/秒',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: MusicAlbumInfo[] }) => {
            return data.items?.map((item: MusicAlbumInfo) => ({
              label: item?.name,
              value: item?.id,
            }));
          },
          allowClear: true,
          api: getMusicAlbumListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            search_key.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            search_key.value = value;
          }, 500),
          params: {
            search_key: search_key.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'malbum_id',
      label: '所属专辑',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            key: '0',
            label: '待发布',
            value: '0',
          },
          {
            key: '1',
            label: '已发布',
            value: '1',
          },
          {
            key: '2',
            label: '发布中',
            value: '2',
          },
        ],
      },
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        aspectRatio: '1/1',
        filed: 'img',
        fileList: fileImageList,
        path: 'manage/music/cover',
        title: '标准图，正方形，尺寸为：1：1',
      },
      disabledOnChangeListener: false,
      fieldName: 'img',
      label: '封面',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['audio/*'],
        filed: 'url',
        fileList: fileUrlList,
        isUpdate,
        path: 'manage/music/url',
      },
      disabledOnChangeListener: false,
      fieldName: 'url',
      label: '音频文件',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['.lrc'],
        filed: 'lyric',
        fileList: fileLrcList,
        isUpdate,
        path: 'manage/music/lyric',
      },
      disabledOnChangeListener: false,
      fieldName: 'lyric',
      label: '歌词文件',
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
      const formData = (await getValues()) as MusicMusicInfo;
      try {
        await (data.value.isUpdate
          ? updateMusicMusicApi(formData, data.value.row?.id)
          : createMusicMusicApi(formData));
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
          url: Array.isArray(init.row.url) ? init.row.url[0].url : init.row.url,
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑音乐' : '创建音乐';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
