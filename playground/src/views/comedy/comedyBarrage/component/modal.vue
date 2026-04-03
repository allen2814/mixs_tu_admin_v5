<script lang="ts" setup>
import type { BatchComedyBarrageFormData } from '../typings';

import type {
  ComedyAnimeRow,
  ComedyEpisodeRow,
} from '#/views/comedy/comedyList/typings';

import { h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createComedyBarrageApi,
  getComedyAnimeListApi,
  getComedyEpisodeListApi,
} from '#/api';
import { formatSecondsToHMS } from '#/utils';
import UploadFile from '#/views/common/upload/uploadFile.vue';

function hmsToSeconds(hms: string): number {
  const parts = String(hms).split(':').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return 0;
  }
  return parts[0]! * 3600 + parts[1]! * 60 + parts[2]!;
}

const data = ref<any>({});
const fetching = ref(false);
const animeKeyword = ref<string>('');
const episodeDurationById = ref<Record<number, number>>({});
const maxDurationLabel = ref<string>('');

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
      fieldName: 'num',
      label: '弹幕数量',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (raw: {
            items?: ComedyAnimeRow[];
            list?: ComedyAnimeRow[];
          }) => {
            const items = raw.items ?? raw.list ?? [];
            return items.map((item: ComedyAnimeRow) => ({
              label: `${item?.info?.name ?? item?.name ?? ''}${item?.info?.series_name ?? item?.series_name ?? ''}`,
              value: item.id,
            }));
          },
          allowClear: true,
          api: getComedyAnimeListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            animeKeyword.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            animeKeyword.value = value;
          }, 500),
          params: {
            name: animeKeyword.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'anime_id',
      label: '漫剧',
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
        if (!formModel.anime_id) {
          return {
            afterFetch: () => [],
          };
        }
        return {
          afterFetch: (raw: {
            items?: ComedyEpisodeRow[];
            list?: ComedyEpisodeRow[];
          }) => {
            const items = raw.items ?? raw.list ?? [];
            const map: Record<number, number> = {};
            for (const item of items) {
              map[item.id] = Number(item.duration) || 0;
            }
            episodeDurationById.value = map;
            return items.map((item: ComedyEpisodeRow) => ({
              label: item.title,
              value: item.id,
            }));
          },
          api: getComedyEpisodeListApi,
          filterOption: false,
          immediate: false,
          notFoundContent: fetching.value ? undefined : null,
          onChange: (episodeId: number) => {
            const sec = episodeDurationById.value[episodeId] ?? 0;
            maxDurationLabel.value = sec ? formatSecondsToHMS(sec) : '';
          },
          params: {
            anime_id: formModel.anime_id,
            page: 1,
            pageSize: 500,
          },
          showSearch: true,
        };
      },
      fieldName: 'episode_id',
      label: '选集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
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
    if (!isValid.valid) {
      return;
    }
    const formData = (await getValues()) as BatchComedyBarrageFormData;
    const position = formData.position;
    if (!position?.[0] || !position?.[1]) {
      message.warning('请选择弹幕时间范围');
      return;
    }
    const position_start = hmsToSeconds(position[0]);
    const position_end = hmsToSeconds(position[1]);
    const episode_id = formData.episode_id;
    const maxSec = episodeDurationById.value[episode_id] ?? 0;
    if (!maxSec) {
      message.warning('选集时长无效，请重新选择选集');
      return;
    }
    try {
      await createComedyBarrageApi({
        content_file: formData.content,
        episode_id,
        max_position: maxSec,
        num: Number(formData.num),
        position_end,
        position_start,
      });
      message.success('操作成功');
      modalApi.close();
    } catch (error) {
      console.error(error);
    } finally {
      data.value.reload?.();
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
          {{ maxDurationLabel }}
        </div>
      </template>
    </BaseForm>
  </Modal>
</template>
