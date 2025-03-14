<script lang="ts" setup>
import type { AlbumHeatInfo } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { updateAlbumHeatApi } from '#/api';

import ChartItem from './chartItem.vue';

const data = ref<any>({});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '自动控制',
            value: 1,
          },
          {
            label: '范围控制',
            value: 2,
          },
        ],
      },
      defaultValue: 2,
      fieldName: 'type',
      label: '类型',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      dependencies: {
        show: (e: Partial<AlbumHeatInfo>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      disabled: true,
      fieldName: 'initial_value',
      label: '初始值',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      dependencies: {
        show: (e: Partial<AlbumHeatInfo>) => {
          return e.type === 2;
        },
        triggerFields: ['type'],
      },
      fieldName: 'initial_value',
      label: '基础值',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        disabled: true,
        formatter: (e: number) => `${e}w`,
      },
      dependencies: {
        show: (e: Partial<AlbumHeatInfo>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      fieldName: 'heat_value',
      label: '热度值',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        maxLength: 8,
      },
      dependencies: {
        show: (e: Partial<AlbumHeatInfo>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      fieldName: 'minimum_value',
      label: '最低值',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        disabled: true,
        formatter: (e: number) => Number(e)?.toFixed?.(4),
      },
      dependencies: {
        show: (e: Partial<AlbumHeatInfo>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      fieldName: 'decay_coefficient',
      label: '衰减系数',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        disabled: true,
        precision: 2,
      },
      dependencies: {
        show: (e: Partial<AlbumHeatInfo>) => {
          return e.type === 2;
        },
        triggerFields: ['type'],
      },
      fieldName: 'max_value',
      label: '最高倍数',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        disabled: true,
        precision: 2,
      },
      dependencies: {
        show: (e: Partial<AlbumHeatInfo>) => {
          return e.type === 2;
        },
        triggerFields: ['type'],
      },
      fieldName: 'min_value',
      label: '最低倍数',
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
      const formData = (await getValues()) as AlbumHeatInfo;
      try {
        await updateAlbumHeatApi(formData, data.value.row?.album_id);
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
      setValues({
        ...init.row,
        max_value: init.row.series_type === 2 ? 6 : 5.5,
        min_value: init.row.series_type === 2 ? 3 : 2.5,
      });
    }
  },
});

const titleMap = computed(() => {
  const { row } = data.value;
  return row?.album_name;
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[40%]">
    <BaseForm class="mt-2" />
    <ChartItem :album-id="data.row?.album_id" />
  </Modal>
</template>
