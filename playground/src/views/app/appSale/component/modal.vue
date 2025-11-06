<script lang="ts" setup>
import type { FlashSaleActivityFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal, z } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import { createFlashSaleActivityApi, updateFlashSaleActivityApi } from '#/api';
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
    ['display_time', ['display_start', 'display_end'], 'YYYY-MM-DD HH:mm:ss'],
    ['sale_time', ['sale_start', 'sale_end'], 'YYYY-MM-DD HH:mm:ss'],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入(仅用于后台展示)',
      },
      fieldName: 'title',
      label: '活动标题',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'image',
        fileList: fileImageList,
        path: 'manage/app/sale/cover',
        size: 5,
        title: '活动配图',
      },
      disabledOnChangeListener: false,
      fieldName: 'image',
      label: '活动配图',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        allowClear: true,
        max: 10,
        min: 1,
        placeholder: '请输入(1-10)',
        step: 0.1,
      },
      fieldName: 'discount',
      label: '秒杀折扣',
      rules: z.number().min(1, '折扣不能小于1').max(10, '折扣不能大于10'),
    },
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD HH:mm:ss',
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'display_time',
      label: '展示时间',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD HH:mm:ss',
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'sale_time',
      label: '秒杀时间',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 3, minRows: 2 },
        placeholder: '请输入(仅用于后台展示)',
      },
      fieldName: 'remark',
      label: '活动备注',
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
      const formData = (await getValues()) as FlashSaleActivityFormData;
      try {
        // 检查同一展示时间内是否已有2个活动
        // 这里需要在API中实现，前端只做提示
        await (data.value.isUpdate
          ? updateFlashSaleActivityApi(formData, data.value.row?.id)
          : createFlashSaleActivityApi(formData));
        message.success('操作成功');
        modalApi.close();
      } catch (error: any) {
        if (error?.message?.includes('展示时间内已存在2个活动')) {
          message.error('展示时间内已存在2个活动，请调整');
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
        setValues({
          ...init.row,
          display_time: [
            dayjs(init.row.display_start_time),
            dayjs(init.row.display_end_time),
          ],
          sale_time: [
            dayjs(init.row.sale_start_time),
            dayjs(init.row.sale_end_time),
          ],
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑活动' : '新建活动';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
