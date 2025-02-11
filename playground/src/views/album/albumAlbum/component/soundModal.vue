<script lang="ts" setup>
import type { Dayjs } from 'dayjs';

import type { AlbumFormData, AlbumSound } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm, z } from '#/adapter/form';
import { createAlbumApi, updateAlbumApi } from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});

const [BaseForm, { getValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['cron_rule', ['cron_rule_date', 'cron_rule_time'], null],
    ['series', ['series_parent', 'series_alias'], null],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'name',
      label: '简洁名称',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'full_name',
      label: '完整名称',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'cover',
        height: 1440,
        path: 'manage/album/sound/cover',
        size: 5,
        width: 1440,
      },
      disabledOnChangeListener: false,
      fieldName: 'cover',
      formItemClass: 'col-span-1',
      label: '封面',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'alias',
      label: '别名',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '音频', value: 1 },
          { label: '视频', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'sound_type',
      label: '文件类型',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'url',
        height: 1440,
        path: 'manage/album/sound/cover',
        width: 1440,
      },
      dependencies: {
        show: (e: Partial<AlbumSound>) => {
          return e.sound_type === 1;
        },
        triggerFields: ['sound_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'url',
      formItemClass: 'col-span-1',
      label: '音频文件',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'video_url',
        height: 1440,
        path: 'manage/album/sound/cover',
        width: 1440,
      },
      dependencies: {
        show: (e: Partial<AlbumSound>) => {
          return e.sound_type === 2;
        },
        triggerFields: ['sound_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'video_url',
      formItemClass: 'col-span-1',
      label: '视频文件',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'lrc_url',
        height: 1440,
        path: 'manage/album/sound/cover',
        width: 1440,
      },
      disabledOnChangeListener: false,
      fieldName: 'lrc_url',
      formItemClass: 'col-span-1',
      label: '字幕文件',
    },
    {
      component: 'TimePicker',
      componentProps: {
        allowClear: false,
        showNow: false,
        valueFormat: 'HH:mm:ss',
      },
      fieldName: 'duration',
      label: '时长',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      defaultValue: 1,
      fieldName: 'sort_order',
      label: '排序',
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
      help: '设置SVIP用户可听的截止时间,时间之后关闭svip可听',
      label: '是否SVIP',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: () => {
        const currentValue = dayjs().add(1, 'hour').format('HH:mm');
        return {
          disabledDate: (current: Dayjs) => {
            return current && current < dayjs().startOf('day');
          },
          showNow: false,
          showTime: {
            defaultValue: dayjs(currentValue, 'HH:mm'),
            format: 'HH:mm',
          },
          valueFormat: 'YYYY-MM-DD HH:mm',
        };
      },
      dependencies: {
        show: (e: Partial<AlbumSound>) => {
          return e.is_svip === 1;
        },
        triggerFields: ['is_svip'],
      },
      fieldName: 'svip_expiration',
      label: 'SVIP截止时间',
      rules: z.string({ required_error: '请选择SVIP截止时间' }).refine(
        (value) => {
          return dayjs(value).isAfter(dayjs());
        },
        {
          message: '时间必须大于当前时间',
        },
      ),
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '否',
            value: 0,
          },
          {
            label: '是',
            value: 1,
          },
        ],
      },
      defaultValue: 0,
      dependencies: {
        disabled: (e: Partial<AlbumSound>) => {
          return e.is_svip === 1;
        },
        trigger(e: Partial<AlbumSound>, form) {
          if (e.is_svip === 1) {
            form.setFieldValue('is_free', 1);
          }
        },
        triggerFields: ['is_svip'],
      },
      fieldName: 'is_free',
      label: '是否VIP',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      defaultValue: 0,
      dependencies: {
        show: (e: Partial<AlbumSound>) => {
          return e.is_free === 1;
        },
        triggerFields: ['is_free'],
      },
      fieldName: 'free_duration',
      label: '免费时长',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '花絮',
            value: 0,
          },
          {
            label: '正剧',
            value: 1,
          },
        ],
      },
      defaultValue: 0,
      fieldName: 'type_id',
      label: '音频类型',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '待发布',
            value: 0,
          },
          {
            label: '发布',
            value: 1,
          },
          {
            label: '定时发布',
            value: 2,
          },
        ],
      },
      defaultValue: 0,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: () => {
        const currentValue = dayjs().add(1, 'hour').format('HH:mm');
        return {
          disabledDate: (current: Dayjs) => {
            return current && current < dayjs().startOf('day');
          },
          showNow: false,
          showTime: {
            defaultValue: dayjs(currentValue, 'HH:mm'),
            format: 'HH:mm',
          },
          valueFormat: 'YYYY-MM-DD HH:mm',
        };
      },
      dependencies: {
        show: (e: Partial<AlbumSound>) => {
          return e.status === 2;
        },
        triggerFields: ['status'],
      },
      fieldName: 'cron_rule',
      label: '发布时间',
      rules: z.string({ required_error: '请选择发布时间' }).refine(
        (value) => {
          return dayjs(value).isAfter(dayjs());
        },
        {
          message: '时间必须大于当前时间',
        },
      ),
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '禁止',
            value: 0,
          },
          {
            label: '允许',
            value: 1,
          },
        ],
      },
      defaultValue: 0,
      fieldName: 'is_download',
      label: '可否下载',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 7, minRows: 4 },
        showCount: true,
      },
      fieldName: 'intro',
      label: '简介',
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
      const formData = await getValues();
      try {
        const params = {
          album: { status: 0 },
          info: formData,
          ...formData,
        } as AlbumFormData;
        await (data.value.isUpdate
          ? updateAlbumApi(params, data.value.row?.id)
          : createAlbumApi(params));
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
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑音频' : '创建音频';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[35%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
