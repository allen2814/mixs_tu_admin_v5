<script lang="ts" setup>
import type { AppAwardFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import { createAppAwardApi, updateAppAwardApi } from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});

const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.image ? [{ url: row?.image }] : [];
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['date', ['begin_date', 'end_date'], 'YYYY-MM-DD HH:mm:ss'],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      fieldName: 'name',
      label: '奖品名称',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '虚拟奖品', value: 1 },
          { label: '实物奖品', value: 2 },
          { label: '感谢参与', value: 3 },
        ],
      },
      fieldName: 'type',
      label: '奖品类型',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '会员', value: 1 },
          { label: '胡萝卜', value: 2 },
        ],
      },
      dependencies: {
        show(values) {
          return values.type === 1;
        },
        triggerFields: ['type'],
      },
      fieldName: 'prize_type',
      label: '奖品类型',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 1,
      },
      dependencies: {
        show(values) {
          return values.type === 1;
        },
        triggerFields: ['type'],
      },

      fieldName: 'type_num',
      label: '虚拟奖品数量',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      fieldName: 'prize_num',
      help: '填写“0”代表无限制',
      label: '中奖人数',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        max: 99,
        min: 0,
      },
      fieldName: 'prize_rate',
      help: '0~99',
      label: '中奖概率',
      rules: 'required',
      suffix: '%',
    },
    {
      component: 'RangePicker',
      componentProps: {
        showTime: true,
      },
      fieldName: 'date',
      help: '奖品进入抽奖池的开始时间、结束时间',
      label: '入奖池时间',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '正常', value: 1 },
          { label: '禁用', value: 2 },
        ],
      },
      fieldName: 'status',
      label: '奖品状态',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'image',
        fileList: fileImageList,
        height: 1440,
        path: 'manage/app/award/image',
        size: 5,
        width: 1440,
      },
      disabledOnChangeListener: false,
      fieldName: 'image',
      label: '奖品图片',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 6, minRows: 4 },
        maxlength: 300,
        showCount: true,
      },
      fieldName: 'remark',
      label: '奖品备注',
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
      const formData = (await getValues()) as AppAwardFormData;
      try {
        await (data.value.isUpdate
          ? updateAppAwardApi(formData, data.value.row?.id)
          : createAppAwardApi(formData));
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
        date: [dayjs(init.row.begin_date), dayjs(init.row.end_date)],
      });
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑奖品' : '创建奖品';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
