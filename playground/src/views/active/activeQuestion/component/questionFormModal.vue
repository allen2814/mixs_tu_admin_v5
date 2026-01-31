<script lang="ts" setup>
import type {
  ActiveQuestionAlbumSaveParams,
  ActiveQuestionItemFormData,
} from '../typings';

import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createActiveQuestionAlbumApi,
  getAlbumListApi,
  updateActiveQuestionAlbumApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const searchKeyword = ref('');

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['show_time', ['show_start_at', 'show_end_at'], 'YYYY-MM-DD HH:mm:ss'],
    [
      'answer_time',
      ['answer_start_at', 'answer_end_at'],
      'YYYY-MM-DD HH:mm:ss',
    ],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'ApiSelect',
      componentProps: () => ({
        afterFetch: (res: any) => {
          const items = Array.isArray(res) ? res : (res?.items ?? []);
          return items.map((item: any) => ({
            label: item?.info?.name
              ? `${item.info.name}${item.info.series_name || ''}`
              : item?.name || '',
            value: item?.info?.album_id ?? item?.album_id ?? item?.id,
          }));
        },
        allowClear: true,
        api: getAlbumListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onSearch: useDebounceFn((value: string) => {
          searchKeyword.value = value;
          fetching.value = !!value;
        }, 500),
        params: {
          keyword: searchKeyword.value,
          status: 1,
        },
        placeholder: '请选择',
        showSearch: true,
      }),
      fieldName: 'album_id',
      label: '关联剧集',
      renderComponentContent: () => ({
        notFoundContent: fetching.value ? h(Spin) : undefined,
      }),
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        maxlength: 30,
        placeholder: '请输入 (30字以内)',
        showCount: true,
      },
      fieldName: 'album_remark',
      label: '剧集简介',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入',
      },
      fieldName: 'album_title',
      label: '题干',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入',
      },
      fieldName: 'option_a',
      label: '选项A',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入',
      },
      fieldName: 'option_b',
      label: '选项B',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入',
      },
      fieldName: 'option_c',
      label: '选项C',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入',
      },
      fieldName: 'option_d',
      label: '选项D',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
          { label: 'C', value: 'c' },
          { label: 'D', value: 'd' },
        ],
        placeholder: '请选择',
      },
      fieldName: 'answer',
      label: '答案',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD HH:mm:ss',
        placeholder: ['请选择日期时间', '请选择日期时间'],
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'show_time',
      label: '题目展示时间',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD HH:mm:ss',
        placeholder: ['请选择日期时间', '请选择日期时间'],
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'answer_time',
      label: '题目答题时间',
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
      const form = (await getValues()) as ActiveQuestionItemFormData & {
        answer_end_at?: string;
        answer_start_at?: string;
        show_end_at?: string;
        show_start_at?: string;
      };
      const question_id = data.value?.question_id;
      if (question_id === undefined || question_id === null) {
        message.error('缺少活动ID');
        return;
      }
      const option = [
        { name: form.option_a ?? '', value: 'a' as const },
        { name: form.option_b ?? '', value: 'b' as const },
        { name: form.option_c ?? '', value: 'c' as const },
        { name: form.option_d ?? '', value: 'd' as const },
      ];
      const payload: ActiveQuestionAlbumSaveParams = {
        album_id: form.album_id!,
        album_remark: form.album_remark ?? '',
        album_title: form.album_title ?? '',
        answer: (form.answer ?? 'a').toLowerCase(),
        answer_end_at: form.answer_end_at ?? '',
        answer_start_at: form.answer_start_at ?? '',
        option,
        question_id,
        show_end_at: form.show_end_at ?? '',
        show_start_at: form.show_start_at ?? '',
      };
      try {
        await (data.value.isUpdate
          ? updateActiveQuestionAlbumApi(data.value.row?.id!, payload)
          : createActiveQuestionAlbumApi(payload));
        message.success('操作成功');
        data.value.reload?.();
        modalApi.close();
      } catch (error: any) {
        if (error?.message?.includes('排序')) {
          message.error('排序值已存在，请使用其他值');
        } else {
          message.error('操作失败');
        }
      } finally {
        data.value.reload?.();
      }
    }
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      if (init.isUpdate && init.row) {
        const row = init.row as {
          album_id?: number;
          album_remark?: string;
          album_title?: string;
          answer?: string;
          answer_end_at?: string;
          answer_start_at?: string;
          option?: { name: string; value: string }[];
          show_end_at?: string;
          show_start_at?: string;
        };
        const opt = row.option ?? [];
        const byVal = (v: string) =>
          opt.find((o) => String(o.value).toLowerCase() === v)?.name ?? '';
        setValues({
          ...row,
          album_id: row.album_id,
          album_remark: row.album_remark,
          album_title: row.album_title,
          answer: (row.answer ?? 'a').toLowerCase(),
          answer_time: [row.answer_start_at, row.answer_end_at],
          option_a: byVal('a'),
          option_b: byVal('b'),
          option_c: byVal('c'),
          option_d: byVal('d'),
          show_time: [row.show_start_at, row.show_end_at],
        });
      }
    }
  },
});

const titleMap = computed(() =>
  data.value.isUpdate ? '编辑答题' : '新增答题',
);
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
