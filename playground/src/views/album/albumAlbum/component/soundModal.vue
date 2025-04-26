<script lang="ts" setup>
import type { Dayjs } from 'dayjs';

import type { AlbumSound, AlbumSoundFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm, z } from '#/adapter/form';
import {
  createAlbumSoundApi,
  getCoverColorApi,
  updateAlbumSoundApi,
} from '#/api';
import ColorPicker from '#/views/common/colorpicker/index.vue';
import { formatRgbString } from '#/views/common/colorpicker/utils';
import { urlHash } from '#/views/common/regx';
import { formatDuration } from '#/views/common/upload/upload-utils';
import UploadFile from '#/views/common/upload/uploadFile.vue';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});

const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.info?.cover ? [{ url: row?.info?.cover }] : [];
});

const isUpdate = computed(() => {
  return data.value.isUpdate;
});

const fileUrlList = computed(() => {
  const { row = {} } = data.value;
  return row?.info?.url ? [{ url: row?.info?.url }] : [];
});

const fileLrcList = computed(() => {
  const { row } = data.value;
  return row?.info?.lrc_url
    ? [{ name: urlHash(row?.info?.lrc_url).filename, url: row?.info?.lrc_url }]
    : [];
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
        aspectRatio: '1/1',
        filed: 'cover',
        fileList: fileImageList,
        onChange: async (res: string) => {
          try {
            const color = await getCoverColorApi(res);
            const rgbColor = formatRgbString(color.rgb);
            setValues({
              cover: res,
              cover_color: rgbColor,
            });
          } catch {
            message.error('获取封面颜色失败');
          }
        },
        path: 'manage/album/sound/cover',
        size: 5,
        title: '标准图，正方形，尺寸为：1：1',
      },
      disabledOnChangeListener: false,
      fieldName: 'cover',
      label: '封面',
      rules: 'required',
    },
    {
      component: markRaw(ColorPicker),
      componentProps: (value: any) => ({
        coverColor: value.cover_color,
      }),
      disabledOnChangeListener: false,
      fieldName: 'cover_color',
      label: '颜色',
      rules: 'required',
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
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['audio/*'],
        filed: 'url',
        fileList: fileUrlList,
        isUpdate,
        onChange: (info: any) => formatDuration(info, setValues),
        path: 'manage/album/sound/url',
      },
      dependencies: {
        show: (e: Partial<AlbumSound>) => {
          return e.sound_type === 1;
        },
        triggerFields: ['sound_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'url',
      label: '音频文件',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['video/*'],
        filed: 'video_url',
        fileList: fileUrlList,
        isUpdate,
        onChange: (info: any) => formatDuration(info, setValues),
        path: 'manage/album/sound/video_url',
      },
      dependencies: {
        show: (e: Partial<AlbumSound>) => {
          return e.sound_type === 2;
        },
        triggerFields: ['sound_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'video_url',
      label: '视频文件',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['.lrc'],
        filed: 'lrc_url',
        fileList: fileLrcList,
        isUpdate,
        path: 'manage/album/sound/lrc_url',
      },
      disabledOnChangeListener: false,
      fieldName: 'lrc_url',
      label: '字幕文件',
    },
    {
      component: 'TimePicker',
      componentProps: {
        allowClear: false,
        showNow: false,
        valueFormat: 'HH:mm:ss',
      },
      dependencies: {
        disabled(e: Partial<AlbumSound>) {
          return !!e.duration;
        },
        triggerFields: ['duration'],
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
      label: '是否收费',
      rules: 'required',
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
      fieldName: 'is_vip',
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
  ],
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});

const [
  IntroBaseForm,
  { getValues: getIntroValues, setValues: setIntroValues },
] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 28, minRows: 25 },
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
      const introData = await getIntroValues();
      try {
        const params = {
          album_id: data.value?.album_id,
          album_sound_id: data.value?.row?.album_sound_id,
          info: { ...formData, intro: introData.intro },
          ...formData,
          intro: introData.intro,
        } as unknown as AlbumSoundFormData;
        if (formData.sound_type === 2) {
          params.info.url = formData.video_url;
        }
        await (isUpdate.value
          ? updateAlbumSoundApi(params, data.value?.row?.album_sound_id)
          : createAlbumSoundApi(params));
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
      const values = {
        ...init.row?.info,
        ...init.row,
        cover_color: formatRgbString(init.row?.info?.cover_color),
      };
      if (init.isUpdate) {
        setValues({
          ...values,
          ...(init.row?.sound_type === 2
            ? { video_url: init.row?.info?.url }
            : {}),
        });
        setIntroValues({
          intro: init.row?.info?.intro,
        });
      }
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑音频' : '创建音频';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[60%]">
    <div class="flex">
      <BaseForm class="mt-2 w-[40%]" />
      <IntroBaseForm class="mt-2 w-[60%]" />
    </div>
  </Modal>
</template>
