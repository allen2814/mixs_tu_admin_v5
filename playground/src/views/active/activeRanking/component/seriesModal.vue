<script lang="ts" setup>
import type { AppointmentRankingSeriesFormData } from '../typings';

import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm, z } from '#/adapter/form';
import {
  createAppointmentRankingSeriesApi,
  getAlbumListApi,
  updateAppointmentRankingSeriesSortApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const album_id = ref('');

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: any[] }) => {
            return data.items?.map((item: any) => ({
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
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            album_id.value = value;
          }, 500),
          params: {
            keyword: album_id.value,
            status: 1, // 只查询上架的
          },
          placeholder: '请选择',
          showSearch: true,
        };
      },
      fieldName: 'series_id',
      label: '关联剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        allowClear: true,
        min: 1,
        placeholder: '请输入',
      },
      fieldName: 'sort_order',
      label: '排序值',
      rules: z.number().min(1, '排序值不能小于1'),
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 3, minRows: 2 },
        placeholder: '请输入',
      },
      fieldName: 'cv_intro',
      label: 'CV简介',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 3, minRows: 2 },
        placeholder: '请输入',
      },
      fieldName: 'series_intro',
      label: '剧集简介',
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
      const formData = (await getValues()) as AppointmentRankingSeriesFormData;
      try {
        data.value.isUpdate
          ? await updateAppointmentRankingSeriesSortApi(
              data.value.row?.id,
              formData,
            )
          : await createAppointmentRankingSeriesApi({
              ...formData,
              id: data.value.row?.id,
              ranking_id: data.value?.ranking_id,
            });

        message.success('操作成功');
        modalApi.close();
      } catch (error: any) {
        if (error?.message?.includes('排序值已存在')) {
          message.error('排序值已存在，请使用其他值');
        } else {
          message.error('操作失败');
        }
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
        setValues(init.row);
      }
    }
  },
});

const titleMap = computed(() => {
  return data.value.isUpdate ? '编辑剧集' : '新增剧集';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
