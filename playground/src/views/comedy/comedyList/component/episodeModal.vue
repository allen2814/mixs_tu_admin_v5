<script lang="ts" setup>
import type { ComedyEpisodeRow } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createComedyEpisodeApi, updateComedyEpisodeApi } from '#/api';
import UploadFile from '#/views/common/upload/uploadFile.vue';

import {
  getComedyEpisodePrimaryFileUrl,
  normalizeEpisodeFiles,
} from '../episodeFiles';

const data = ref<{
  anime_id?: number;
  isUpdate?: boolean;
  reload?: () => void;
  row?: ComedyEpisodeRow;
}>({});

const fileUrlList = computed(() => {
  const row = data.value.row;
  const url = row ? getComedyEpisodePrimaryFileUrl(row) : undefined;
  return url ? [{ url }] : [];
});

const isUpdate = computed(() => data.value.isUpdate === true);

function onEpisodeFileChange(
  info: number | string | undefined,
  setValues: (v: Record<string, any>) => void,
) {
  if (info === undefined || info === null) {
    setValues({
      duration: undefined,
      file_size: undefined,
      files: '',
    });
    return;
  }
  if (typeof info === 'number' && !Number.isNaN(info)) {
    setValues({ duration: info });
    return;
  }
  if (typeof info === 'string') {
    setValues({ files: info });
  }
}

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
      componentProps: { allowClear: true, placeholder: '选集标题' },
      fieldName: 'title',
      label: '选集标题',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '待发布', value: 1 },
          { label: '上架', value: 2 },
          { label: '定时发布', value: 3 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '上架状态',
      rules: 'selectRequired',
    },
    {
      component: 'DatePicker',
      componentProps: {
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      dependencies: {
        show: (e: Partial<ComedyEpisodeRow>) => {
          return e.status === 3;
        },
        triggerFields: ['status'],
      },
      fieldName: 'publish_time',
      label: '发布时间',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '完全免费', value: 1 },
          { label: '广告解锁', value: 2 },
          { label: 'VIP解锁', value: 3 },
          { label: '付费解锁', value: 4 },
        ],
      },
      defaultValue: 1,
      fieldName: 'pay_type',
      label: '付费类型',
      rules: 'selectRequired',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['audio/*', 'video/*'],
        filed: 'files',
        fileList: fileUrlList,
        isUpdate,
        onChange: (info: number | string | undefined) =>
          onEpisodeFileChange(info, setValues),
        onFileChange: (file: File) => {
          if (file?.size) {
            setValues({ file_size: file.size });
          }
        },
        path: 'manage/anime/episode/file',
        service: false,
      },
      disabledOnChangeListener: false,
      fieldName: 'files',
      label: '选集文件',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        class: 'w-full',
        min: 0,
        placeholder: '时长（秒）',
      },
      fieldName: 'duration',
      label: '时长（秒）',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        class: 'w-full',
        min: 0,
        placeholder: '字节',
      },
      fieldName: 'file_size',
      label: '文件大小（字节）',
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
    if (!isValid.valid) return;
    const v = (await getValues()) as Record<string, any>;
    const anime_id = data.value.anime_id;
    if (!anime_id) {
      message.error('缺少漫剧 ID');
      return;
    }
    const body = {
      anime_id,
      duration: Number(v.duration),
      file_size: Number(v.file_size),
      files: String(v.files).trim(),
      pay_type: Number(v.pay_type),
      publish_time: v.publish_time ? String(v.publish_time) : undefined,
      status: Number(v.status),
      title: String(v.title).trim(),
    };
    try {
      await (data.value.isUpdate && data.value.row?.id
        ? updateComedyEpisodeApi({
            ...body,
            id: data.value.row.id,
          })
        : createComedyEpisodeApi(body));
      message.success('操作成功');
      modalApi.close();
    } catch (error) {
      console.error(error);
    } finally {
      data.value.reload?.();
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<typeof data.value>();
      data.value = init ?? {};
      if (init?.isUpdate && init.row) {
        const r = init.row;
        const fileItems = normalizeEpisodeFiles(r);
        const primary =
          fileItems.find(
            (x) => String(x.resolution ?? '').toLowerCase() === 'raw',
          ) ?? fileItems[0];
        const { files: _files, ...rest } = r as Record<string, unknown>;
        setValues({
          ...rest,
          duration: r.duration ?? primary?.duration,
          file_size: r.file_size ?? primary?.file_size,
          files: getComedyEpisodePrimaryFileUrl(r) ?? '',
        });
      }
    }
  },
});

const titleMap = computed(() =>
  data.value.isUpdate ? '编辑选集' : '新增选集',
);
</script>

<template>
  <Modal destroy-on-close :title="titleMap" class="w-[560px]">
    <BaseForm class="mt-2 max-h-[65vh] overflow-y-auto" />
  </Modal>
</template>
