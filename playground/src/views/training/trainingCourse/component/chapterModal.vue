<script lang="ts" setup>
import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createTrainingCourseChapterApi,
  updateTrainingCourseChapterApi,
} from '#/api';
import { formatDuration } from '#/views/common/upload/upload-utils';
import UploadFile from '#/views/common/upload/uploadFile.vue';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fileList = computed(() => {
  const { row } = data.value;
  return row?.cover ? [{ url: row?.cover }] : [];
});
const coverList = computed(() => {
  const { row } = data.value;
  return row?.cover ? [{ url: row?.cover }] : [];
});
const isUpdate = computed(() => {
  return data.value.isUpdate;
});

const fileUrlList = computed(() => {
  const { row = {} } = data.value;
  return row?.info?.url ? [{ url: row?.info?.url }] : [];
});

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
          { label: '视频', value: 1 },
          { disabled: true, label: '音频', value: 2 },
          { disabled: true, label: '文档', value: 3 },
          { disabled: true, label: '图文', value: 4 },
          { disabled: true, label: '其他', value: 5 },
        ],
      },
      defaultValue: 1,
      fieldName: 'type',
      label: '类型',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'title',
      label: '标题',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'cover',
        fileList,
        path: 'manage/training/chapter/cover',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'cover',
      label: '封面',
    },
    {
      component: 'Textarea',
      componentProps: {
        rows: 4,
      },
      fieldName: 'description',
      label: '详情',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_recorded_broadcast',
      label: '是否录播',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_copy',
      label: '允许复制详情',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_free',
      label: '是否免费',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      fieldName: 'sort',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '显示', value: 1 },
          { label: '隐藏', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'hidden_status',
      label: '章节显示状态',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['video/*'],
        filed: 'video_url',
        fileList: fileUrlList,
        isUpdate,
        onChange: (info: any) => formatDuration(info, setValues, 'video_url'),
        path: 'course/training/chapter/video_url',
      },
      disabledOnChangeListener: false,
      fieldName: 'video_url',
      label: '视频文件',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        max: 122,
        min: 1,
      },
      fieldName: 'duration',
      label: '时长',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'cover_url',
        fileList: coverList,
        path: 'manage/training/chapter/cover',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'cover_url',
      label: '视频贴片图',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_drag',
      label: '是否允许拖拽',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_multiple',
      label: '是否允许倍速',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_record',
      label: '是否允许录屏',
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
      const formData = (await getValues()) as any;
      formData.course_id = data.value?.course_id;
      try {
        await (data.value.isUpdate
          ? updateTrainingCourseChapterApi(formData, data.value.row?.id)
          : createTrainingCourseChapterApi(formData));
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
          class_start_time: init.row?.class_start_time
            ? dayjs(init.row?.class_start_time)
            : undefined,
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑章节' : '创建章节';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[40%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
