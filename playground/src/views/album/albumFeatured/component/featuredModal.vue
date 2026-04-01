<script lang="ts" setup>
import type { Dayjs } from 'dayjs';

import type { AlbumInfo, AlbumSound } from '../../albumAlbum/typings';
import type { AlbumFeaturedItem, AlbumFeaturedTreeRootInfo } from '../typings';

import { computed, h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createAlbumFeaturedItemApi,
  getAlbumListApi,
  getAlbumSoundListApi,
  getComedyAnimeListApi,
  getComedyEpisodeListApi,
  getMusicMusicListApi,
  getStoryListApi,
  getTrainingCourseListApi,
  updateAlbumFeaturedItemApi,
} from '#/api';
import { ALBUM_TYPE_OPTIONS, getAlbumTypeLabel } from '#/utils';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fetching = ref(false);
const album_id = ref<string>('');
const story_id = ref<string>('');
const music_id = ref<string>('');
const course_id = ref<string>('');
const comedy_anime_keyword = ref<string>('');
const fileList = computed(() => {
  const { row } = data.value;
  return row?.thumb_url ? [{ url: row?.thumb_url }] : [];
});

const schemas = ref<any[]>([]);

const updateSchemas = (init: AlbumFeaturedTreeRootInfo) => {
  const sign = init?.sign;
  const map = {
    'home/across': {
      height: 507,
      title: '首页横幅，长方形，尺寸为：1053 * 507',
      width: 1053,
    },
    'home/week': {
      aspectRatio: '1/1',
      title: '精品周更，正方形，尺寸比例为：1/1',
    },
  };
  const value = Object.keys(map).includes(sign)
    ? map[sign as keyof typeof map]
    : {};
  schemas.value = [
    {
      component: 'Select',
      componentProps: {
        options: ALBUM_TYPE_OPTIONS,
      },
      fieldName: 'album_type',
      label: '作品类型',
      show: init.type === 1,
    },
    {
      component: 'ApiSelect',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: `${item?.info?.name}${item?.info?.series_name}——${getAlbumTypeLabel(item?.type)}`,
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
            type: formModel.album_type,
          },
          showSearch: true,
        };
      },
      fieldName: 'album_id',
      label: '关联剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
      show: init.type === 1,
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: item?.title,
              value: item?.user_story_id,
            }));
          },
          allowClear: true,
          api: getStoryListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            story_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            story_id.value = value;
          }, 500),
          params: {
            search_key: story_id.value,
            status: 1,
          },
          showSearch: true,
        };
      },
      fieldName: 'story_id',
      label: '关联小说',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
      show: init.type === 2,
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: item?.audio_name,
              value: item?.id,
            }));
          },
          allowClear: true,
          api: getMusicMusicListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            music_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            music_id.value = value;
          }, 500),
          params: {
            keyword: music_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'music_id',
      label: '关联音乐',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
      show: init.type === 3,
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: item?.title,
              value: item?.id,
            }));
          },
          allowClear: true,
          api: getTrainingCourseListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            course_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            course_id.value = value;
          }, 500),
          params: {
            title: course_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'course_id',
      label: '关联课程',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
      show: init.type === 5,
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items?: any[]; list?: any[] }) => {
            const items = data?.list ?? data?.items ?? [];
            return items.map((item: any) => {
              const name = item.name ?? item.info?.name ?? '';
              const series = item.series_name ?? item.info?.series_name ?? '';
              const label =
                name && series
                  ? `${name}——${series}`
                  : name || series || String(item.id);
              return { label, value: item.id };
            });
          },
          allowClear: true,
          api: getComedyAnimeListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            comedy_anime_keyword.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            comedy_anime_keyword.value = value;
          }, 500),
          params: {
            anime_type: 2,
            name: comedy_anime_keyword.value,
            orderBy: 'id',
            orderType: 'desc',
            page: 1,
            pageSize: 50,
          },
          showSearch: true,
        };
      },
      fieldName: 'album_id',
      label: '关联漫剧',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
      show: init.type === 7,
    },
    {
      component: 'ApiSelect',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        return {
          afterFetch: (data: { items?: any[]; list?: any[] }) => {
            const items = data?.list ?? data?.items ?? [];
            return items.map((item: any) => ({
              label: item.title ?? String(item.id),
              value: item.id,
            }));
          },
          api: getComedyEpisodeListApi,
          filterOption: false,
          immediate: false,
          notFoundContent: fetching.value ? undefined : null,
          params: {
            anime_id: Number(formModel.album_id),
            orderBy: 'id',
            orderType: 'desc',
            page: 1,
            pageSize: 200,
          },
          showSearch: true,
        };
      },
      dependencies: {
        show(values: Record<string, any>) {
          return !!values.album_id && init.type === 7;
        },
        triggerFields: ['album_id'],
      },
      fieldName: 'sound_id',
      label: '关联选集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      show: init.type === 7,
    },
    {
      component: 'ApiSelect',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        return {
          afterFetch: (data: AlbumSound[]) => {
            return data?.map((item: AlbumSound) => ({
              label: item.info?.full_name,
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
      dependencies: {
        show(values: Record<string, any>) {
          return !!values.album_id && init.type === 1;
        },
        triggerFields: ['album_id'],
      },
      fieldName: 'sound_id',
      label: '关联章节',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      show: init.type === 1,
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'thumb_url',
        fileList,
        ...value,
        path: 'manage/album/featured/cover',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'thumb_url',
      label: '封面',
      rules: 'required',
      show: true,
    },
    {
      component: 'InputNumber',
      defaultValue: 1,
      fieldName: 'sort_order',
      label: '排序',
      rules: 'required',
      show: true,
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
      show: true,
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
      label: '有效时间',
      show: true,
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 15, minRows: 3 },
        showCount: true,
      },
      fieldName: 'description',
      label: '描述',
      show: true,
    },
  ].filter((item) => item.show);
};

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
  schema: schemas as any,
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
      const formData = (await getValues()) as AlbumFeaturedItem;
      formData.type = data.value.type;
      formData.category_id = data.value.category_id || 0;
      if (data.value.type === 2) {
        formData.album_id = formData.story_id || 0;
      }
      if (data.value.type === 3) {
        formData.album_id = formData.music_id || 0;
      }
      if (data.value.type === 5) {
        formData.album_id = formData.course_id || 0;
      }
      try {
        await (data.value.isUpdate
          ? updateAlbumFeaturedItemApi(formData, data.value.row?.id)
          : createAlbumFeaturedItemApi(formData));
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
      updateSchemas(init as AlbumFeaturedTreeRootInfo);
      if (init.isUpdate) {
        setValues({
          ...init.row,
          between_time: init.row.start_time
            ? [dayjs(init.row.start_time), dayjs(init.row.end_time)]
            : undefined,
          course_id: init.row.album_id,
          music_id: init.row.album_id,
          story_id: init.row.album_id,
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑推荐位' : '创建推荐位';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
