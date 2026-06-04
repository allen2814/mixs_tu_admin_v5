<script lang="ts" setup>
import type { ShortVideoTagInfo } from '../../tagManage/typings';
import type { ShortVideoInfo } from '../typings';

import type { AlbumInfo } from '#/views/album/albumAlbum/typings';
import type { UserUserInfo } from '#/views/user/userUser/typings';

import { computed, h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createShortVideoApi,
  getAlbumSelectListApi,
  getShortVideoTagListApi,
  getUserUserListApi,
  updateShortVideoApi,
} from '#/api';
import UploadFile from '#/views/common/upload/uploadFile.vue';

const data = ref<any>({});
const fetching = ref(false);
const user_id = ref<number>(0);
const album_id = ref<number>(0);
const tagNameKw = ref<string>('');

const isUpdate = computed(() => data.value.isUpdate);

const fileUrlList = computed(() => {
  const { row } = data.value;
  return row?.video_url ? [{ url: row.video_url }] : [];
});

const onTagSearch = useDebounceFn((v: string) => {
  tagNameKw.value = v || '';
}, 400);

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
      fieldName: 'title',
      label: '标题',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => ({
        afterFetch: (res: UserUserInfo[]) =>
          res?.map((item: UserUserInfo) => ({
            label: item?.lable,
            value: item?.user_id,
          })),
        allowClear: true,
        api: getUserUserListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          user_id.value = 0;
        }, 500),
        onSearch: useDebounceFn((e: number) => {
          user_id.value = e;
        }, 500),
        params: {
          search_key: user_id.value,
        },
        showSearch: true,
      }),
      fieldName: 'user_id',
      label: '发布用户',
      renderComponentContent: () => ({
        notFoundContent: fetching.value ? h(Spin) : undefined,
      }),
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        class: 'w-full',
        min: 0,
      },
      defaultValue: 0,
      fieldName: 'sort_order',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      defaultValue: 0,
      fieldName: 'is_hot',
      label: '是否热门',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
      },
      defaultValue: 0,
      fieldName: 'is_filter_content',
      label: '是否过滤',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        rows: 4,
      },
      fieldName: 'content',
      label: '内容',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['video/*'],
        filed: 'video_url',
        fileList: fileUrlList,
        isUpdate,
        path: 'manage/social/short/video_url',
      },
      disabledOnChangeListener: false,
      fieldName: 'video_url',
      label: '视频文件',
    },
    {
      component: 'ApiSelect',
      componentProps: () => ({
        afterFetch: (res: { items: AlbumInfo[] }) =>
          res.items?.map((item: AlbumInfo) => ({
            label: item?.album_name,
            value: item?.album_id,
          })),
        allowClear: true,
        api: getAlbumSelectListApi,
        filterOption: false,
        notFoundContent: fetching.value ? undefined : null,
        onClear: useDebounceFn(() => {
          album_id.value = 0;
        }, 500),
        onSearch: useDebounceFn((e: number) => {
          album_id.value = e;
        }, 500),
        params: {
          keyword: album_id.value,
        },
        showSearch: true,
      }),
      fieldName: 'album_id',
      label: '关联剧集',
      renderComponentContent: () => ({
        notFoundContent: fetching.value ? h(Spin) : undefined,
      }),
    },
    {
      component: 'ApiSelect',
      componentProps: () => ({
        afterFetch: (
          res: ShortVideoTagInfo[] | { items: ShortVideoTagInfo[] },
        ) => {
          const items = Array.isArray(res) ? res : (res?.items ?? []);
          return items.map((item: ShortVideoTagInfo) => ({
            label: item.name,
            value: item.id,
          }));
        },
        allowClear: true,
        api: getShortVideoTagListApi,
        filterOption: false,
        mode: 'multiple',
        onClear: () => {
          tagNameKw.value = '';
        },
        onSearch: onTagSearch,
        params: {
          name: tagNameKw.value,
          page: 1,
          pageSize: 100,
          status: 1,
        },
        placeholder: '搜索标签',
        showSearch: true,
      }),
      fieldName: 'tag_ids',
      label: '关联标签',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'tags',
      label: '标签文本',
    },
    {
      component: 'InputNumber',
      componentProps: {
        class: 'w-full',
        min: 0,
      },
      fieldName: 'user_story_id',
      label: '故事ID',
    },
    {
      component: 'Switch',
      componentProps: {
        checkedChildren: '是',
        checkedValue: 1,
        class: 'w-auto',
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      defaultValue: 0,
      fieldName: 'is_top',
      label: '是否置顶',
    },
    {
      component: 'Switch',
      componentProps: {
        checkedChildren: '是',
        checkedValue: 1,
        class: 'w-auto',
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      defaultValue: 0,
      fieldName: 'is_private',
      label: '是否私有',
    },
    {
      component: 'Switch',
      componentProps: {
        checkedChildren: '是',
        checkedValue: 1,
        class: 'w-auto',
        unCheckedChildren: '否',
        unCheckedValue: 0,
      },
      defaultValue: 0,
      fieldName: 'is_draft',
      label: '是否草稿',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '后台', value: 1 },
          { label: '用户', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'source',
      label: '来源',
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
      const values = (await getValues()) as ShortVideoInfo & {
        tag_ids?: number[] | string;
      };
      const formData: ShortVideoInfo = {
        ...values,
        tag_ids: Array.isArray(values.tag_ids)
          ? values.tag_ids.join(',')
          : values.tag_ids,
      };
      try {
        await (data.value.isUpdate
          ? updateShortVideoApi(formData, data.value.row?.id)
          : createShortVideoApi(formData));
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
        const tagIds = init.row?.tag_ids
          ? String(init.row.tag_ids).split(',').filter(Boolean).map(Number)
          : [];
        setValues({
          ...init.row,
          tag_ids: tagIds,
        });
      }
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑短视频' : '创建短视频';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-2/5">
    <BaseForm class="mt-2" />
  </Modal>
</template>
