<script lang="ts" setup>
import type { Ref } from 'vue';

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
const serialDramaKeyword = ref<string | undefined>();
const fullSeasonKeyword = ref<string | undefined>();
const audioDramaKeyword = ref<string | undefined>();

// 创建 ApiSelect 组件的 componentProps 工厂函数
const createApiSelectProps = (
  episodeType: string,
  keywordRef: Ref<string | undefined>,
  params: Record<string, any>,
  options?: { allowClear?: boolean },
) => {
  return (formModel: Partial<Record<string, any>>) => {
    const types = formModel?.episode_types || [];
    if (!types.includes(episodeType)) {
      return {
        afterFetch: () => {
          return [];
        },
      };
    }
    return {
      afterFetch: (data: { items: AlbumInfo[] }) => {
        return data.items?.map((item: AlbumInfo) => ({
          label: `${item?.info?.name}${item?.info?.series_name}`,
          value: item?.info?.album_id,
        }));
      },
      ...(options?.allowClear !== false && { allowClear: true }),
      api: getAlbumListApi,
      filterOption: false,
      immediate: false,
      mode: 'multiple',
      notFoundContent: fetching.value ? undefined : null,
      onClear: useDebounceFn(() => {
        keywordRef.value = undefined;
      }, 500),
      onSearch: useDebounceFn((value: string) => {
        keywordRef.value = value as string;
      }, 500),
      params: {
        keyword: keywordRef.value,
        ...params,
      },
      placeholder: '请选择',
      showSearch: true,
    };
  };
};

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
        placeholder: ['开始时间', '结束时间'],
        showTime: true,
      },
      fieldName: 'between_time',
      label: '限免时间',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        mode: 'multiple',
        options: [
          { label: '连续季', value: '1' },
          { label: '全一期', value: '2' },
          { label: '有声剧', value: '5' },
        ],
        placeholder: '请选择',
      },
      fieldName: 'episode_types',
      label: '剧集类型',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: createApiSelectProps('1', serialDramaKeyword, {
        series_type: '1,3', // 连续季
      }),
      dependencies: {
        show: (values: any) => {
          const types = values?.episode_types || [];
          return types.includes('1');
        },
        triggerFields: ['episode_types'],
      },
      fieldName: 'serial_drama_ids',
      label: '连续季',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: createApiSelectProps('2', fullSeasonKeyword, {
        series_type: 2, // 全一期
      }),
      dependencies: {
        show: (values: any) => {
          const types = values?.episode_types || [];
          return types.includes('2');
        },
        triggerFields: ['episode_types'],
      },
      fieldName: 'full_season_ids',
      label: '全一期',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: createApiSelectProps('5', audioDramaKeyword, {
        type: 3, // 有声剧
      }),
      dependencies: {
        show: (values: any) => {
          const types = values?.episode_types || [];
          return types.includes('5');
        },
        triggerFields: ['episode_types'],
      },
      fieldName: 'audio_drama_ids',
      label: '有声剧',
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

      // 构建albums数组
      const albums: Array<{ album_ids: number[]; album_type: number }> = [];

      // 连续剧 (album_type: 1)
      if (formData.serial_drama_ids && formData.serial_drama_ids.length > 0) {
        albums.push({
          album_ids: formData.serial_drama_ids.map(Number),
          album_type: 1,
        });
      }

      // 全一期 (album_type: 2)
      if (formData.full_season_ids && formData.full_season_ids.length > 0) {
        albums.push({
          album_ids: formData.full_season_ids.map(Number),
          album_type: 2,
        });
      }

      // 有声剧 (album_type: 5)
      if (formData.audio_drama_ids && formData.audio_drama_ids.length > 0) {
        albums.push({
          album_ids: formData.audio_drama_ids.map(Number),
          album_type: 5,
        });
      }

      const params = {
        content: albums,
        end_date: formData.end_date,
        start_date: formData.start_date,
        type: 2,
      };

      try {
        await (data.value.isUpdate
          ? updateAlbumLimittheaterApi(params as any, data.value.row?.id)
          : createAlbumLimittheaterApi(params as any));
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
        // 从content数组中提取数据
        const content = init.row.content || [];
        const types: string[] = [];
        let serialDramaIds: number[] = [];
        let fullSeasonIds: number[] = [];
        let audioDramaIds: number[] = [];

        // 遍历content数组，根据album_type分组
        content.forEach((item: { album_ids: number[]; album_type: number }) => {
          const albumIds = item.album_ids || [];
          switch (item.album_type) {
            case 1: {
              // 连续剧
              if (!types.includes('1')) types.push('1');
              serialDramaIds = [...serialDramaIds, ...albumIds];
              break;
            }
            case 2: {
              // 全一期
              if (!types.includes('2')) types.push('2');
              fullSeasonIds = [...fullSeasonIds, ...albumIds];
              break;
            }
            case 5: {
              // 有声剧
              if (!types.includes('5')) types.push('5');
              audioDramaIds = [...audioDramaIds, ...albumIds];
              break;
            }
          }
        });

        setValues({
          ...init.row,
          audio_drama_ids: audioDramaIds.length > 0 ? audioDramaIds : undefined,
          between_time: [dayjs(init.row.start_date), dayjs(init.row.end_date)],
          episode_types: types,
          full_season_ids: fullSeasonIds.length > 0 ? fullSeasonIds : undefined,
          serial_drama_ids:
            serialDramaIds.length > 0 ? serialDramaIds : undefined,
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
