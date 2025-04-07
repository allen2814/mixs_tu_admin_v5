<script lang="ts" setup>
import type { AppRuleInfo } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import { createAppRuleApi, updateAppRuleApi } from '#/api';

import DayTimeTwoFields from '../modules/day_timeTwoFields.vue';

const data = ref<any>({});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    [
      'validity',
      ['activity_start_time', 'activity_end_time'],
      'YYYY-MM-DD HH:mm',
    ],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: 'Android', value: 1 },
          { label: 'IOS', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'category_id',
      label: '客户端',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 0,
      fieldName: 'is_svip',
      label: 'SVIP',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '名称',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '币', value: 1 },
          { label: '包月', value: 2 },
          { label: '连续包月', value: 3 },
          { label: '包年', value: 4 },
          { label: '天', value: 5 },
        ],
      },
      defaultValue: 5,
      fieldName: 'type_id',
      label: '类型',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 1,
        precision: 0,
      },
      defaultValue: 1,
      dependencies: {
        show(values) {
          return values.type_id === 1;
        },
        triggerFields: ['type_id'],
      },
      fieldName: 'egold',
      label: '赠币',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
        precision: 0,
      },
      defaultValue: 0,
      dependencies: {
        show(values) {
          return values.type_id === 1;
        },
        triggerFields: ['type_id'],
      },
      fieldName: 'coupon',
      label: '赠券',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '天',
        min: 1,
        precision: 0,
      },
      defaultValue: 30,
      dependencies: {
        show(values) {
          return values.type_id === 2 || values.type_id === 3;
        },
        triggerFields: ['type_id'],
      },
      fieldName: 'month_time',
      label: '包月天数',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '天',
        min: 1,
        precision: 0,
      },
      defaultValue: 365,
      dependencies: {
        show(values) {
          return values.type_id === 4;
        },
        triggerFields: ['type_id'],
      },

      fieldName: 'year_day',
      label: '包年天数',
      rules: 'required',
    },
    {
      component: markRaw(DayTimeTwoFields),
      dependencies: {
        show(values) {
          return values.type_id === 5;
        },
        triggerFields: ['type_id'],
      },
      disabledOnChangeListener: false,
      fieldName: 'day',
      label: '时长',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        max: 100,
        min: 1,
        precision: 0,
      },
      defaultValue: 1,
      fieldName: 'sort_order',
      help: '数字越大越靠前',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '元',
        max: 5000,
        min: 1,
        precision: 2,
      },
      defaultValue: 1,
      fieldName: 'money',
      label: '价格',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '正常', value: 1 },
          { label: '隐藏', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: '包年',
            value: 'http://oss-api-audio.zuidie.net/common/baonian.webp',
          },
          {
            label: '包月',
            value: 'http://oss-api-audio.zuidie.net/common/baoyue.webp',
          },
          {
            label: '试用',
            value: 'http://oss-api-audio.zuidie.net/common/shiyong.webp',
          },
          {
            label: '推荐',
            value: 'http://oss-api-audio.zuidie.net/common/tuijian.webp',
          },
        ],
      },
      defaultValue: 'http://oss-api-audio.zuidie.net/common/tuijian.webp',
      fieldName: 'icon',
      label: '标签',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 0,
      fieldName: 'is_activity',
      label: '开启活动',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '元',
        max: 5000,
        min: 1,
        precision: 2,
      },
      defaultValue: 1,
      dependencies: {
        show(values) {
          return values.is_activity === 1;
        },
        triggerFields: ['is_activity'],
      },
      fieldName: 'activity_money',
      label: '价格',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD HH:mm',
        showTime: true,
      },
      dependencies: {
        show(values) {
          return values.is_activity === 1;
        },
        triggerFields: ['is_activity'],
      },
      fieldName: 'validity',
      label: '有效期',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 3, minRows: 2 },
      },
      fieldName: 'description',
      label: '介绍',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 3, minRows: 2 },
      },
      fieldName: 'desc_1',
      label: '说明1',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 3, minRows: 2 },
      },
      fieldName: 'desc_2',
      label: '说明2',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 3, minRows: 2 },
      },
      fieldName: 'desc_3',
      label: '说明3',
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
      const formData = (await getValues()) as AppRuleInfo;
      formData.money = formData.money * 100;
      formData.activity_money = formData.activity_money * 100;
      if (formData.type_id === 5) {
        formData.day_time = Number(formData.day['0']);
        formData.day_type = Number(formData.day['1']);
      }
      if (formData.type_id === 4) {
        formData.month_time = formData.year_day;
      }
      formData.is_vip = formData.is_svip === 1 ? 0 : 1;
      try {
        await (data.value.isUpdate
          ? updateAppRuleApi(formData, data.value.row?.id)
          : createAppRuleApi(formData));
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
        const params = { ...init.row };
        params.month_time = params.month_time / 86_400;
        params.money = params.money / 100;
        params.activity_money = params.activity_money / 100;
        const validity = [
          dayjs(params.activity_start_time),
          dayjs(params.activity_end_time),
        ];
        params.validity = params.is_activity ? validity : undefined;
        setValues({
          ...params,
          day: params.day_type ? [params.day_time, params.day_type] : [1, 1],
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑规则' : '创建规则';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-2/5">
    <BaseForm class="mt-2" />
  </Modal>
</template>
