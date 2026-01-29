<script lang="ts" setup>
import type { AppDecorateFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import { createAppDecorateApi, updateAppDecorateApi } from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});

const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.icon ? [{ url: row?.icon }] : [];
});

const validityType = ref<number>(1); // 1-固定有效期，2-相对有效期，3-永久

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['date', ['start_time', 'end_time'], 'YYYY-MM-DD HH:mm:ss'],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      fieldName: 'name',
      label: '装扮名称',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '身份铭牌', value: 1 },
          { label: '头像框', value: 2 },
        ],
        placeholder: '请选择',
      },
      fieldName: 'dress_type',
      label: '装扮类型',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'icon',
        fileList: fileImageList,
        path: 'manage/app/decorate/icon',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'icon',
      help: '身份铭牌: 156*40',
      label: '图片',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        onChange: (value: number) => {
          validityType.value = value;
        },
        options: [
          { label: '固定有效期', value: 2 },
          { label: '相对有效期', value: 3 },
          { label: '永久', value: 1 },
        ],
        placeholder: '请选择',
      },
      fieldName: 'validity_type',
      label: '有效期类型',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD HH:mm:ss',
        showTime: true,
      },
      dependencies: {
        show(values) {
          return values.validity_type === 2;
        },
        triggerFields: ['validity_type'],
      },
      fieldName: 'date',
      label: '有效期',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 1,
        placeholder: '请输入整数',
      },
      dependencies: {
        show(values) {
          return values.validity_type === 3;
        },
        triggerFields: ['validity_type'],
      },
      fieldName: 'validity_days',
      label: '有效期',
      rules: 'required',
      suffix: '天过期(领取后)',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 6, minRows: 4 },
        maxlength: 500,
        placeholder: '请输入介绍 (装扮介绍将在APP内展示给用户)',
        showCount: true,
      },
      fieldName: 'descrition',
      label: '装扮介绍',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '下架', value: 0 },
          { label: '上架', value: 1 },
          { label: '已过期', value: 2 },
        ],
      },
      defaultValue: 0,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 6, minRows: 4 },
        maxlength: 500,
        placeholder: '请输入备注内容 (备注内容仅在后台展示)',
        showCount: true,
      },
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
      const formData = (await getValues()) as AppDecorateFormData;
      try {
        await (data.value.isUpdate
          ? updateAppDecorateApi(formData, data.value.row?.id)
          : createAppDecorateApi(formData));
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
      validityType.value = init.row?.validity_type || 1;

      const formValues: any = {
        ...init.row,
        // 如果是新增模式，设置默认状态为下架
        status: init.row?.status ?? 0,
      };
      // 如果是编辑模式且有固定有效期，设置日期范围
      if (
        init.row?.validity_type === 1 &&
        init.row?.start_time &&
        init.row?.end_time
      ) {
        formValues.date = [
          dayjs(init.row.start_time),
          dayjs(init.row.end_time),
        ];
      }

      setValues(formValues);
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑装扮' : '新增装扮';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
