<script lang="ts" setup>
import type { AppointmentRankingActivityFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAppointmentRankingActivityApi,
  updateAppointmentRankingActivityApi,
} from '#/api';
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
    [
      'appointment_time',
      ['appointment_start', 'appointment_end'],
      'YYYY-MM-DD HH:mm:ss',
    ],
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
        path: 'manage/app/ranking/cover',
        size: 5,
        title: '活动配图',
      },
      disabledOnChangeListener: false,
      fieldName: 'image',
      label: '活动配图',
    },
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD HH:mm:ss',
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'appointment_time',
      label: '预约时间',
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
      const formData =
        (await getValues()) as AppointmentRankingActivityFormData;
      try {
        await (data.value.isUpdate
          ? updateAppointmentRankingActivityApi(formData, data.value.row?.id)
          : createAppointmentRankingActivityApi(formData));
        message.success('操作成功');
        modalApi.close();
      } catch {
        message.error('操作失败');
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
          appointment_time: [
            init.row.appointment_start_time,
            init.row.appointment_end_time,
          ],
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '活动编辑' : '新建活动';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
