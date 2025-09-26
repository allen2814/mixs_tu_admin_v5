<script lang="ts" setup>
import type { AlbumInfo, AlbumSound } from '#/views/album/albumAlbum/typings';
import type { StoryInfo } from '#/views/story/storyStory/typings';

import { h, markRaw, ref } from 'vue';

import { useVbenModal, z } from '@vben/common-ui';
import { triggerDownload } from '@vben/utils';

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
  postAppNotifyUserNumberApi,
  testAppNotifyApi,
} from '#/api';
import UploadFile from '#/views/common/upload/uploadFile.vue';

const data = ref<any>({});
const fetching = ref(false);
const album_id = ref<string>('');
const novel_id = ref<string>('');
const loadingTest = ref(false);
const isUpdate = ref(false);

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
      fieldName: 'content',
      label: '内容',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '立即发送',
            value: 'now',
          },
          {
            label: '定时发送',
            value: 'cron',
          },
        ],
      },
      defaultValue: 'now',
      fieldName: 'send_type',
      label: '发送状态',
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
      dependencies: {
        show(values) {
          return values.send_type === 'cron';
        },
        triggerFields: ['send_type'],
      },
      fieldName: 'send_time',
      label: '发送时间',
      rules: 'required',
    },
    {
      component: 'CheckboxGroup',
      componentProps: {
        options: [
          {
            label: 'push',
            value: 2,
          },
          {
            label: '站内信',
            value: 1,
          },
        ],
      },
      defaultValue: [2],
      fieldName: 'send_channel',
      label: '发送形式',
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
      dependencies: {
        show(values) {
          return (
            Array.isArray(values.send_channel) &&
            values.send_channel.includes(1)
          );
        },
        triggerFields: ['send_channel'],
      },
      fieldName: 'expire_time',
      label: '站内信下架时间',
      rules: 'required',
    },
    {
      component: 'Input',
      dependencies: {
        show(values) {
          return (
            Array.isArray(values.send_channel) &&
            values.send_channel.includes(1)
          );
        },
        triggerFields: ['send_channel'],
      },
      fieldName: 'message_type_time_help',
      label: '',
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
            {
              label: 'H5',
              value: 'h5',
            },
          ],
        };
      },
      defaultValue: 'home',
      fieldName: 'message_type',
      label: '跳转页面',
      rules: 'required',
    },
    {
      component: 'Input',
      dependencies: {
        show(values) {
          return values.message_type === 'h5';
        },
        triggerFields: ['message_type'],
      },
      fieldName: 'url',
      label: '链接',
      rules: z
        .string()
        .nonempty('请输入H5 URL')
        .refine((value) => /^(?:http|https):\/\/[^ "]+$/.test(value), {
          message: '请输入正确的H5 URL',
        }),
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
          return values.message_type === 'work_detail';
        },
        triggerFields: ['message_type'],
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
          return values.message_type === 'album_player';
        },
        triggerFields: ['message_type'],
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
          return values.message_type === 'album_player' && values.album_id;
        },
        triggerFields: ['message_type', 'album_id'],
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
          return values.message_type === 'novel_details';
        },
        triggerFields: ['message_type'],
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
              disabled: formModel.message_type === 'home',
              label: '条件用户',
              value: 'condition',
            },
            {
              label: '列表上传',
              value: 'file',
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
      component: 'Input',
      dependencies: {
        show(values) {
          return values.receiver_type === 'file';
        },
        triggerFields: ['receiver_type'],
      },
      fieldName: 'download_button',
      label: '下载模板文件',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['.xlsx'],
        filed: 'file',
        path: '/app/notify/file',
      },
      dependencies: {
        show(values) {
          return values.receiver_type === 'file';
        },
        triggerFields: ['receiver_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'file',
      label: '文件',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        if (!formModel.file) {
          return {
            afterFetch: () => {
              return [];
            },
            disabled: true,
          };
        }
        return {
          afterFetch: (data: { count: number }) => {
            setValues({ user_number_list: data?.count });
            return [{ label: data?.count, value: data?.count }];
          },
          api: postAppNotifyUserNumberApi,
          disabled: true,
          filterOption: false,
          immediate: false,
          notFoundContent: fetching.value ? undefined : null,
          params: {
            file: formModel.file,
          },
        };
      },
      defaultValue: 0,
      dependencies: {
        show(values) {
          return values.receiver_type === 'file' && values.file;
        },
        triggerFields: ['receiver_type', 'file'],
      },
      fieldName: 'user_number_list',
      label: '预估接收用户数',
    },
    {
      component: 'ApiSelect',
      componentProps: (formModel: Partial<Record<string, any>>) => {
        if (
          (!formModel.album_id &&
            !formModel.novel_id &&
            !formModel.work_detail_id) ||
          formModel.message_type === 'home' ||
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
            setValues({ user_number: data?.count });
            return [{ label: data?.count, value: data?.count }];
          },
          api: getAppNotifyUserNumberApi,
          disabled: true,
          filterOption: false,
          immediate: false,
          notFoundContent: fetching.value ? undefined : null,
          params: {
            path: formModel.message_type,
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
      defaultValue: 0,
      dependencies: {
        show(values) {
          return (
            values.is_read &&
            values.is_subscription &&
            values.receiver_type === 'condition' &&
            values.message_type !== 'home'
          );
        },
        triggerFields: [
          'is_read',
          'is_subscription',
          'receiver_type',
          'message_type',
        ],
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
      fieldName: 'user_ids',
      label: '用户ID',
      rules: 'required',
    },
    {
      component: 'InputSearch',
      componentProps: {
        enterButton: '发送测试',
        loading: loadingTest.value,
        onSearch: useDebounceFn((e) => handleTest(e), 3000),
        placeholder: '最多发送5个用户,用户ID用英文逗号分隔',
      },
      fieldName: 'test_uid',
      label: '测试用户ID',
    },
  ],
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});

const params = (value: any, isTest: boolean) => {
  let message_user_params = {} as any;
  switch (value.receiver_type) {
    case 'all': {
      message_user_params = {
        receiver_type: value.receiver_type,
        type_value: undefined,
      };
      break;
    }
    case 'condition': {
      message_user_params = {
        receiver_type: value.receiver_type,
        type_value: {
          is_read: value.is_read,
          is_subscription: value.is_subscription,
        },
      };
      break;
    }
    case 'file': {
      message_user_params = {
        receiver_type: value.receiver_type,
        type_value: value.file,
      };
      break;
    }
    case 'user': {
      message_user_params = {
        receiver_type: value.receiver_type,
        type_value: value.user_ids,
      };
      break;
    }
  }
  if (isTest) {
    message_user_params.receiver_type = 'user';
    message_user_params.type_value = value.test_uid;
    value.is_dev = isTest;
  }
  return {
    ...value,
    message_type_params: {
      ...value,
    },
    message_user_params,
  } as any;
};

async function handleTest(e: string) {
  try {
    const uIds = e;
    if (!uIds) {
      message.error('请输入测试用户ID');
      return;
    }
    const isValid = await validate();
    if (isValid.valid) {
      const value = (await getValues()) as any;
      try {
        loadingTest.value = true;
        const data = params(value, true);
        await testAppNotifyApi(data);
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
  onConfirm: useDebounceFn(async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as any;
      const data = params(formData, false);
      try {
        await createAppNotifyApi(data);
        message.success('操作成功');
        modalApi.close();
      } catch (error) {
        console.error(error);
      } finally {
        data.value.reload?.();
      }
    }
  }, 3000),
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      isUpdate.value = !!init.isUpdate;
      modalApi.setState({ showConfirmButton: !isUpdate.value });
      if (init.isUpdate) {
        setValues({
          ...init.row,
          ...init.row.message_user_params,
          ...init.row.message_type_params,
        });
      }
    }
  },
  showConfirmButton: true,
});

const downloadFile = () => {
  triggerDownload(
    'http://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/example.xlsx',
    '模板文件.xlsx',
    100,
  );
};
</script>
<template>
  <Modal destroy-on-close title="创建通知" class="w-1/3">
    <BaseForm class="mt-2">
      <template #message_type_time_help>
        <div class="text-sm text-gray-500" @click="downloadFile">
          注意：站内信会发布至APP内用户【消息-官方通知】，下架后消失
        </div>
      </template>
      <template #download_button>
        <a class="cursor-pointer text-blue-500" @click="downloadFile">
          下载模板文件
        </a>
      </template>
    </BaseForm>
  </Modal>
</template>
