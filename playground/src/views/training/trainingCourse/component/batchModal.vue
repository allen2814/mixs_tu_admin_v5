<script lang="ts" setup>
import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs, { Dayjs } from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createTrainingCourseBatchApi,
  updateTrainingCourseBatchApi,
} from '#/api';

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
      component: 'Input',
      fieldName: 'title',
      label: '批次名称',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        max: 10,
        min: 1,
      },
      fieldName: 'cycle',
      label: '周期',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: () => {
        const currentValue = dayjs().add(1, 'hour').format('HH:mm:ss');
        return {
          disabledDate: (current: Dayjs) => {
            return current && current < dayjs().startOf('hour');
          },
          showNow: false,
          showTime: {
            defaultValue: dayjs(currentValue, 'HH:mm:ss'),
            format: 'HH:mm:ss',
          },
          valueFormat: 'YYYY-MM-DD HH:mm:ss',
        };
      },
      fieldName: 'publish_time',
      label: '上架时间',
    },
    {
      component: 'Textarea',
      fieldName: 'remark',
      label: '备注',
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
      const formData = (await getValues()) as any;
      formData.course_id = data.value.course_id;
      try {
        await (data.value.isUpdate
          ? updateTrainingCourseBatchApi(formData, data.value.row?.id)
          : createTrainingCourseBatchApi(formData));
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
        setValues({
          ...init.row,
          publish_time: init.row?.publish_time && dayjs(init.row?.publish_time),
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑批次' : '创建批次';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
