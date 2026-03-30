<script lang="ts" setup>
import type { AppActivityFormData } from '../typings';

import { computed, h, markRaw, ref } from 'vue';

import { useVbenModal, z } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createAppActivityApi,
  getAlbumListApi,
  getCommunityTopicListApi,
  getTrainingCourseListApi,
  updateAppActivityApi,
} from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fetching = ref(false);
const course_id = ref('');
const social_topic_id = ref('');
const album_id = ref('');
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
    ['time', ['start_time', 'end_time'], 'YYYY-MM-DD HH:mm:ss'],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: '首页Tab活动位',
            value: 1,
          },
          {
            label: 'Tab活动位',
            value: 2,
          },
          {
            label: '小说活动位',
            value: 3,
          },
          {
            label: '金刚区活动位',
            value: 4,
          },
          {
            label: '接单活动位',
            value: 5,
          },
          {
            label: '广场活动位',
            value: 6,
          },
          {
            label: '免费听活动位',
            value: 7,
          },
          {
            label: '书城Tab活动位',
            value: 8,
          },
          {
            label: '首页广告位',
            value: 9,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'position_id',
      label: '位置',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            // disabled: true,
            label: '站内',
            value: 1,
          },
          {
            label: '站外',
            value: 2,
          },
        ],
      },
      defaultValue: 2,
      fieldName: 'link_type',
      label: '链接类型',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: '剧集',
            value: 1,
          },
          {
            label: '课程',
            value: 2,
          },
          {
            label: '社区帖子',
            value: 3,
          },
        ],
      },
      defaultValue: 1,
      dependencies: {
        show: (e: { link_type?: number }) => {
          return e.link_type === 1;
        },
        triggerFields: ['link_type'],
      },
      fieldName: 'type',
      label: '跳转位置',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: { id: number; title: string }[] }) => {
            return data.items?.map((item: { id: number; title: string }) => ({
              label: item.title,
              value: item.id,
            }));
          },
          allowClear: true,
          api: getTrainingCourseListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            course_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            course_id.value = value;
          }, 500),
          params: {
            title: course_id.value,
          },
          showSearch: true,
        };
      },
      dependencies: {
        show: (e: { link_type?: number; type?: number }) => {
          return e?.link_type === 1 && e?.type === 2;
        },
        triggerFields: ['link_type', 'type'],
      },
      fieldName: 'course_id',
      label: '课程',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: {
            items: { social_topic_id: number; title: string }[];
          }) => {
            return data.items?.map(
              (item: { social_topic_id: number; title: string }) => ({
                label: item.title,
                value: item.social_topic_id,
              }),
            );
          },
          allowClear: true,
          api: getCommunityTopicListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            social_topic_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            social_topic_id.value = value;
          }, 500),
          params: {
            social_topic_id: social_topic_id.value,
          },
          showSearch: true,
        };
      },
      dependencies: {
        show: (e: { link_type?: number; type?: number }) => {
          return e?.link_type === 1 && e?.type === 3;
        },
        triggerFields: ['link_type', 'type'],
      },
      fieldName: 'social_topic_id',
      label: '帖子ID',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: {
            items: { album_id: number; info: { name: string } }[];
          }) => {
            return data.items?.map(
              (item: { album_id: number; info: { name: string } }) => ({
                label: item?.info?.name,
                value: item.album_id,
              }),
            );
          },
          allowClear: true,
          api: getAlbumListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            album_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            album_id.value = value;
          }, 500),
          params: {
            keyword: album_id.value,
          },
          showSearch: true,
        };
      },
      dependencies: {
        show: (e: { link_type?: number; type?: number }) => {
          return e?.link_type === 1 && e?.type === 1;
        },
        triggerFields: ['link_type', 'type'],
      },
      fieldName: 'album_id',
      label: '剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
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
            label: '启用',
            value: 1,
          },
          {
            label: '禁用',
            value: 0,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'Input',
      dependencies: {
        show(values) {
          return values.link_type === 2;
        },
        triggerFields: ['link_type'],
      },
      fieldName: 'link_url',
      label: '链接地址',
      rules: z
        .string()
        .nonempty('请输入链接地址')
        .refine((value) => /^(?:http|https):\/\/[^ "]+$/.test(value), {
          message: '请输入正确的链接地址',
        }),
    },
    {
      component: 'Input',
      fieldName: 'title',
      label: '标题',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'image',
        fileList: fileImageList,
        path: 'manage/app/activity/image',
        size: 5,
        title: '标准图，正方形，尺寸为：1：1',
      },
      disabledOnChangeListener: false,
      fieldName: 'image',
      label: '封面',
      rules: 'required',
    },
    {
      component: 'RangePicker',
      componentProps: {
        showTime: true,
      },
      fieldName: 'time',
      label: '有效时间',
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
      const formData = (await getValues()) as AppActivityFormData;
      try {
        await (data.value.isUpdate
          ? updateAppActivityApi(formData, data.value.row?.id)
          : createAppActivityApi(formData));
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
          time: [dayjs(init.row.start_time), dayjs(init.row.end_time)],
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑活动位' : '创建活动位';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
