<script lang="ts" setup>
import type { MusicMusicInfo } from '../../musicMusic/typings';
import type { MusicRecCategory, MusicRecFormData } from '../typings';

import { computed, h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createMusicRecApi,
  getMusicMusicListApi,
  updateMusicRecApi,
} from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fetching = ref(false);
const keyword = ref<string>('');

const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.thumb_url ? [{ url: row?.thumb_url }] : [];
});

const options = computed(() => {
  return data.value?.categoryList?.map((item: MusicRecCategory) => ({
    label: item.tab,
    value: item.key,
  }));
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
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: MusicMusicInfo[] }) => {
            return data.items?.map((item: MusicMusicInfo) => ({
              label: item?.audio_name,
              value: item?.id,
            }));
          },
          api: getMusicMusicListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onSearch: useDebounceFn((value: string) => {
            keyword.value = value;
          }, 500),
          params: {
            keyword: keyword.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'music_id',
      label: '关联音乐',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        disabled: true,
        options,
      },
      fieldName: 'category',
      label: '分类',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'thumb_url',
        fileList: fileImageList,
        height: 336,
        path: 'manage/music/rec/cover',
        title: '标准图，正方形，尺寸为：336*336',
        width: 336,
      },
      disabledOnChangeListener: false,
      fieldName: 'thumb_url',
      label: '封面',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 1,
      },
      defaultValue: 1,
      fieldName: 'sort_order',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: '正常',
            value: 1,
          },
          {
            label: '隐藏',
            value: 0,
          },
        ],
      },
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'start_time',
      label: '生效日期',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'end_time',
      label: '到期日期',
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
      const formData = (await getValues()) as MusicRecFormData;
      formData.category = data.value.activeKey;
      try {
        await (data.value.isUpdate
          ? updateMusicRecApi(formData, data.value.row?.id)
          : createMusicRecApi(formData));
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
          category: init.row.category,
        });
      } else {
        setValues({
          category: init.activeKey.value,
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑音乐推荐位' : '创建音乐推荐位';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
