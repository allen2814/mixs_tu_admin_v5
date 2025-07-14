<script lang="ts" setup>
import type { AppNotifyFormData } from '../typings';

import type { AlbumInfo, AlbumSound } from '#/views/album/albumAlbum/typings';
import type { StoryInfo } from '#/views/story/storyStory/typings';

import { h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';
import dayjs, { Dayjs } from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createAppNotifyApi,
  getAlbumListApi,
  getAlbumSoundListApi,
  getAppNotifyUserNumberApi,
  getStoryListApi,
  pushAppNotifyApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const album_id = ref<string>('');
const novel_id = ref<string>('');
const loadingTest = ref(false);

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
        maxlength: 32,
        showCount: true,
      },
      fieldName: 'title',
      label: '标题',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        autosize: {
          maxRows: 8,
          minRows: 4,
        },
        maxlength: 100,
        showCount: true,
      },
      fieldName: 'alert',
      label: '内容',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '立即发送',
            value: 1,
          },
          {
            label: '定时发送',
            value: 8,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '发送状态',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: () => {
        const currentValue = dayjs().add(1, 'hour').format('HH:mm');
        return {
          disabledDate: (current: Dayjs) => {
            return current && current < dayjs().startOf('hour');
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
        show(values) {
          return values.status === 8;
        },
        triggerFields: ['status'],
      },
      fieldName: 'cron_time',
      label: '发送时间',
      rules: 'required',
    },
    {
      component: 'Divider',
      fieldName: 'divider',
      label: '跳转页面信息',
    },
    {
      component: 'Select',
      componentProps: () => {
        return {
          options: [
            {
              label: '首页',
              value: 'home',
            },
            {
              label: '剧集详情页',
              value: 'work_detail',
            },
            {
              label: '播放页',
              value: 'album_player',
            },
            {
              label: '小说详情页',
              value: 'novel_details',
            },
          ],
        };
      },
      defaultValue: 'home',
      fieldName: 'path',
      label: '跳转页面',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: `${item?.info?.name}${item?.info?.series_name}`,
              value: item?.info?.album_id,
            }));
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
        show(values) {
          return values.path === 'work_detail';
        },
        triggerFields: ['path'],
      },
      fieldName: 'work_detail_id',
      label: '剧集',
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
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: `${item?.info?.name}${item?.info?.series_name}`,
              value: item?.info?.album_id,
            }));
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
        show(values) {
          return values.path === 'album_player';
        },
        triggerFields: ['path'],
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
      component: 'ApiSelect',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        if (!formModel.album_id) {
          return {
            afterFetch: () => {
              return [];
            },
          };
        }
        return {
          afterFetch: (data: AlbumSound[]) => {
            return data.map((item: AlbumSound) => ({
              label: item.info?.name,
              value: item.info?.album_sound_id,
            }));
          },
          api: getAlbumSoundListApi,
          filterOption: false,
          immediate: false,
          notFoundContent: fetching.value ? undefined : null,
          params: { album_id: formModel.album_id },
          showSearch: true,
        };
      },
      dependencies: {
        show(values) {
          return values.path === 'album_player' && values.album_id;
        },
        triggerFields: ['path', 'album_id'],
      },
      fieldName: 'sound_id',
      label: '章节',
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
          afterFetch: (data: { items: StoryInfo[] }) => {
            return data.items?.map((item: StoryInfo) => ({
              label: item?.title,
              value: item?.user_story_id,
            }));
          },
          allowClear: true,
          api: getStoryListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            novel_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            novel_id.value = value;
          }, 500),
          params: {
            search_key: novel_id.value,
          },
          showSearch: true,
        };
      },
      dependencies: {
        show(values) {
          return values.path === 'novel_details';
        },
        triggerFields: ['path'],
      },
      fieldName: 'novel_id',
      label: '小说',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'Divider',
      fieldName: 'divider',
      label: '接收用户信息',
    },
    {
      component: 'RadioGroup',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        return {
          options: [
            {
              label: '全部用户',
              value: 'all',
            },
            {
              label: '指定用户',
              value: 'user',
            },
            {
              disabled: formModel.path === 'home',
              label: '条件用户',
              value: 'condition',
            },
          ],
        };
      },
      defaultValue: 'all',
      fieldName: 'receiver_type',
      label: '接收用户群',
      labelWidth: 120,
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: () => {
        return {
          options: [
            {
              label: '不限制',
              value: '0',
            },
            {
              label: '是',
              value: 1,
            },
            {
              label: '否',
              value: 2,
            },
          ],
        };
      },
      dependencies: {
        show(values) {
          return values.receiver_type === 'condition';
        },
        triggerFields: ['receiver_type'],
      },
      fieldName: 'is_subscription',
      label: '是否收藏',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: () => {
        return {
          options: [
            {
              label: '不限制',
              value: '0',
            },
            {
              label: '是',
              value: 1,
            },
            {
              label: '否',
              value: 2,
            },
          ],
        };
      },
      dependencies: {
        show(values) {
          return values.receiver_type === 'condition';
        },
        triggerFields: ['receiver_type'],
      },
      fieldName: 'is_read',
      label: '是否收听',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        if (
          (!formModel.album_id &&
            !formModel.novel_id &&
            !formModel.work_detail_id) ||
          formModel.path === 'home' ||
          !formModel.is_read ||
          !formModel.is_subscription ||
          formModel.receiver_type !== 'condition'
        ) {
          return {
            afterFetch: () => {
              return [];
            },
            disabled: true,
          };
        }
        return {
          afterFetch: (data: { count: number }) => {
            return [{ label: data?.count, value: 1 }];
          },
          api: getAppNotifyUserNumberApi,
          disabled: true,
          filterOption: false,
          immediate: false,
          notFoundContent: fetching.value ? undefined : null,
          params: {
            path: formModel.path,
            path_id:
              formModel.work_detail_id ||
              formModel.album_id ||
              formModel.novel_id,
            rules: {
              is_read: formModel.is_read,
              is_subscription: formModel.is_subscription,
            },
          },
          showSearch: true,
        };
      },
      defaultValue: 1,
      dependencies: {
        show(values) {
          return (
            values.is_read &&
            values.is_subscription &&
            values.receiver_type === 'condition' &&
            values.path !== 'home'
          );
        },
        triggerFields: ['is_read', 'is_subscription', 'receiver_type', 'path'],
      },
      fieldName: 'user_number',
      label: '预估接收用户数',
    },
    {
      component: 'Textarea',
      componentProps: {
        autosize: {
          maxRows: 8,
          minRows: 4,
        },
        placeholder: '请输入用户ID，多个用户ID用英文逗号分隔,最多1000个',
      },
      dependencies: {
        show(values) {
          return values.receiver_type === 'user';
        },
        triggerFields: ['receiver_type'],
      },
      fieldName: 'receiver_ids',
      label: '用户ID',
      rules: 'required',
    },
    {
      component: 'InputSearch',
      componentProps: {
        enterButton: '发送测试',
        loading: loadingTest.value,
        onSearch: handleTest,
        placeholder: '最多发送5个用户,用户ID用英文逗号分隔',
      },
      fieldName: 'test_uid',
      label: '测试用户ID',
    },
  ],
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});

async function handleTest(e: string) {
  try {
    const uIds = e;
    if (!uIds) {
      message.error('请输入测试用户ID');
      return;
    }
    const isValid = await validate();
    if (isValid.valid) {
      const value = (await getValues()) as AppNotifyFormData;
      try {
        loadingTest.value = true;
        const data = {
          ...value,
          is_test: true,
          receiver_type: undefined,
          rules: {
            is_read: value.is_read,
            is_subscription: value.is_subscription,
          },
          uid: uIds,
        } as unknown as AppNotifyFormData;
        await pushAppNotifyApi(data, true);
        await pushAppNotifyApi(data, false);
        message.success('推送成功');
      } catch (error) {
        console.error(error);
      }
    }
  } finally {
    loadingTest.value = false;
  }
}

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as AppNotifyFormData;
      formData.rules = {
        is_read: formData.is_read,
        is_subscription: formData.is_subscription,
      };
      try {
        await createAppNotifyApi(formData);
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
      setValues({
        ...init.row,
      });
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="创建通知" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
