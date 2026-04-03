<script lang="ts" setup>
import type { Dayjs } from 'dayjs';

import type { ComedyCommentFormData } from '../typings';

import type {
  ComedyAnimeRow,
  ComedyEpisodeRow,
} from '#/views/comedy/comedyList/typings';

import { h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createComedyCommentApi,
  getComedyAnimeListApi,
  getComedyEpisodeListApi,
  getUserUserListApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const animeKeyword = ref<string>('');
const user_id = ref<string>('');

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
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { name: string; user_id: number }[]) => {
            return data.map((item: { name: string; user_id: number }) => ({
              label: item.name,
              value: item.user_id,
            }));
          },
          allowClear: true,
          api: getUserUserListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            user_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            user_id.value = value;
          }, 500),
          params: {
            search_key: user_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'user_id',
      label: '用户',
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
          { label: '随机', value: '1' },
          { label: '当前时间', value: '2' },
          { label: '指定时间', value: '3' },
          { label: '范围时间', value: '4' },
        ],
      },
      defaultValue: '1',
      fieldName: 'date_type',
      label: '评论时间',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        disabledDate: (current: Dayjs) => {
          return current && current > dayjs();
        },
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      dependencies: {
        show: (e: Partial<ComedyCommentFormData>) => {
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
      dependencies: {
        show: (e: Partial<ComedyCommentFormData>) => {
          return e.date_type === '4';
        },
        triggerFields: ['date_type'],
      },
      fieldName: 'date_range',
      label: '选择时间',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        maxlength: 200,
        showCount: true,
      },
      fieldName: 'title',
      label: '标题',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 8, minRows: 3 },
        maxlength: 200,
        showCount: true,
      },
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
        await createComedyCommentApi(formData as ComedyCommentFormData);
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
