<script lang="ts" setup>
import type { HeatDetailModalData, HeatDetailRow } from './typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';

import HeatDetailChartItem from './HeatDetailChartItem.vue';

const data = ref<Partial<HeatDetailModalData> & { row?: HeatDetailRow }>({});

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
        show: (e: Partial<HeatDetailRow>) => {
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
        show: (e: Partial<HeatDetailRow>) => {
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
        show: (e: Partial<HeatDetailRow>) => {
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
        show: (e: Partial<HeatDetailRow>) => {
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
        show: (e: Partial<HeatDetailRow>) => {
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
        show: (e: Partial<HeatDetailRow>) => {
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
        show: (e: Partial<HeatDetailRow>) => {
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
      const formData = (await getValues()) as HeatDetailRow;
      const rk = (data.value.rowIdKey ?? 'album_id') as keyof HeatDetailRow;
      const id = Number(data.value.row?.[rk]);
      try {
        await data.value.updateHeat?.(formData, id);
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
      const init =
        modalApi.getData<HeatDetailModalData>() as HeatDetailModalData;
      data.value = init;
      const cf = init.chartRowField ?? init.chartIdKey ?? 'anime_id';
      let merged: HeatDetailRow = { ...init.row };
      if (init.loadRowDetail) {
        const entityId = Number(init.row?.[cf as keyof HeatDetailRow]);
        if (entityId > 0) {
          try {
            const detail = await init.loadRowDetail(entityId);
            merged = { ...merged, ...detail };
          } catch (error) {
            console.error(error);
          }
        }
      }
      const st = merged.series_type ?? merged.anime?.series_type;
      setValues({
        ...merged,
        heat_value: merged.heat_value ?? merged.heat,
        max_value: st === 2 ? 2.5 : 2,
        min_value: st === 2 ? 1.5 : 1,
      });
    }
  },
});

const titleMap = computed(() => {
  const row = data.value.row;
  if (!row) return '';
  const tk = data.value.titleKey ?? 'album_name';
  const primary = row[tk as keyof HeatDetailRow];
  if (primary !== null && primary !== '') return String(primary);
  const name = row.name ?? row.anime?.name;
  if (name !== null && name !== '') return String(name);
  return '';
});

const chartEntityId = computed(() => {
  const row = data.value.row;
  if (!row) return 0;
  const field = data.value.chartRowField ?? data.value.chartIdKey ?? 'album_id';
  return Number(row[field as keyof HeatDetailRow]);
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[40%]">
    <BaseForm class="mt-2" />
    <HeatDetailChartItem
      v-if="chartEntityId > 0 && data.chartApi && data.chartIdKey"
      :chart-api="data.chartApi"
      :chart-id-key="data.chartIdKey"
      :entity-id="chartEntityId"
    />
  </Modal>
</template>
