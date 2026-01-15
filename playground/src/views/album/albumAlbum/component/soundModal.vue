<script lang="ts" setup>
import type { Dayjs } from 'dayjs';

import type { AlbumSound, AlbumSoundFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm, z } from '#/adapter/form';
import { createAlbumSoundApi, updateAlbumSoundApi } from '#/api';
import { urlHash } from '#/views/common/regx';
import { formatDuration } from '#/views/common/upload/upload-utils';
import UploadFile from '#/views/common/upload/uploadFile.vue';

import CoverDrawer from './coverDrawer.vue';

const data = ref<any>({});
const imagesData = ref<Array<{ cover: string; cover_color: string }>>([]);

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

// 处理封面数据确认
const handleCoverConfirm = (
  coverData: Array<{ cover: string; cover_color: string }>,
) => {
  imagesData.value = coverData;
  setValues({ images: coverData });
};

const [CoverDrawerComponent, coverDrawerApi] = useVbenDrawer({
  connectedComponent: CoverDrawer,
});

// 打开抽屉时更新数据
const openCoverDrawer = async () => {
  // 优先使用 info.images，如果没有则使用表单中的 images
  const images = data.value?.row?.info?.images || [];
  imagesData.value = images;
  coverDrawerApi.setData({
    defaultValue: imagesData.value,
    onConfirm: handleCoverConfirm,
  });
  coverDrawerApi.open();
};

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
      component: 'Button',
      componentProps: {
        onClick: openCoverDrawer,
        type: 'primary',
      },
      fieldName: 'images',
      formItemClass: 'col-span-1',
      label: '封面',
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
        onChange: (info: any) => formatDuration(info, setValues, 'url'),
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
        onChange: (info: any) => formatDuration(info, setValues, 'video_url'),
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
      fieldName: 'is_free',
      label: '是否收费',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: 'VIP', value: 1 },
          { label: 'SVIP', value: 2 },
        ],
      },
      defaultValue: 1,
      dependencies: {
        show: (e: Partial<AlbumSound>) => {
          return e.is_free === 1;
        },
        triggerFields: ['is_free'],
      },
      fieldName: 'vip_type',
      label: '会员类型',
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
          return e.vip_type === 2;
        },
        triggerFields: ['vip_type'],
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
    // 确保关闭时也关闭 cover drawer
    if (coverDrawerApi.useStore()?.value?.isOpen) {
      coverDrawerApi.close();
    }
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
          ...formData,
          album_id: data.value?.album_id,
          album_sound_id: data.value?.row?.album_sound_id,
          cron: { rule: formData.cron_rule },
          info: {
            ...formData,
            images: formData.images || [],
            intro: introData.intro,
          },
        } as unknown as AlbumSoundFormData;
        if (formData.sound_type === 2) {
          params.info.url = formData.video_url;
        }
        await (isUpdate.value
          ? updateAlbumSoundApi(params, data.value?.row?.album_sound_id)
          : createAlbumSoundApi(params));
        message.success('操作成功');
        // 确保关闭时也关闭 cover drawer
        if (coverDrawerApi.useStore()?.value?.isOpen) {
          coverDrawerApi.close();
        }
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
        cron_rule: init.row?.cron?.rule,
        images: init.row?.info?.images || [],
      };
      if (init.isUpdate) {
        setValues({
          ...values,
          ...(init.row?.sound_type === 2
            ? { video_url: init.row?.info?.url }
            : {}),
        });
        imagesData.value = init.row?.info?.images || [];
        setIntroValues({
          intro: init.row?.info?.intro,
        });
      }
    } else {
      // modal 关闭时，确保 cover drawer 也关闭
      if (coverDrawerApi.useStore()?.value?.isOpen) {
        coverDrawerApi.close();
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
      <BaseForm class="mt-2 w-[40%]">
        <template #images>
          <Button type="primary" @click="openCoverDrawer">管理封面</Button>
        </template>
      </BaseForm>
      <IntroBaseForm class="mt-2 w-[60%]" />
    </div>
    <CoverDrawerComponent />
  </Modal>
</template>
