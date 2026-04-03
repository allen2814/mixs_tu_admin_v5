<script lang="ts" setup>
import type { Dayjs } from 'dayjs';

import type { BatchComedyCommentFormData } from '../typings';

import type {
  ComedyAnimeRow,
  ComedyEpisodeRow,
} from '#/views/comedy/comedyList/typings';

import { h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createBatchComedyCommentApi,
  getComedyAnimeListApi,
  getComedyEpisodeListApi,
} from '#/api';
import UploadFile from '#/views/common/upload/uploadFile.vue';

const data = ref<any>({});
const fetching = ref(false);
const animeKeyword = ref<string>('');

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
            return items.map((item: ComedyEpisodeRow) => ({
              label: item.title,
              value: item.id,
            }));
          },
          api: getComedyEpisodeListApi,
          filterOption: false,
          immediate: false,
          notFoundContent: fetching.value ? undefined : null,
          params: {
            anime_id: formModel.anime_id,
            page: 1,
            pageSize: 500,
          },
          showSearch: true,
        };
      },
      fieldName: 'episode_id',
      label: '评论选集',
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
        maxlength: 200,
      },
      fieldName: 'title',
      label: '标题',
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
        await createBatchComedyCommentApi(
          formData as BatchComedyCommentFormData & { content?: string },
        );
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
  <Modal destroy-on-close title="批量新增评论">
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
