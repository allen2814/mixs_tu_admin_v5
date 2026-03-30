<script lang="ts" setup>
import type { getStorySourceListParams, StoryInfo } from '../typings';

import type { AlbumInfo } from '#/views/album/albumAlbum/typings';
import type { StorySortInfo } from '#/views/story/storySort/typings';
import type { UserUserInfo } from '#/views/user/userUser/typings';

import { computed, h, markRaw, ref } from 'vue';

import { useAccess } from '@vben/access';
import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createStoryApi,
  getAlbumSelectListApi,
  getStorySortListApi,
  getStorySortTagListApi,
  getStorySourceListApi,
  getUserUserListApi,
  updateStoryApi,
} from '#/api';
import TagsFields from '#/views/common/tag/modules/tagsFields.vue';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const user_id = ref<number>(0);
const album_id = ref<number>(0);
const fetching = ref<boolean>(false);
const keyword = ref<string>('');

const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.cover_image ? [{ url: row?.cover_image }] : [];
});

const keywordArr = computed(() => {
  const { row } = data.value;
  return row?.keywords?.split(',') || [];
});

const { hasAccessByCodes } = useAccess();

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
          { label: '短篇', value: 1 },
          { label: '中篇', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'story_type',
      label: '小说类型',
      rules: 'required',
    },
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
      component: 'Input',
      fieldName: 'author.nickname',
      label: '作者',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '连载中', value: 1 },
          { label: '已完结', value: 2 },
        ],
      },
      dependencies: {
        show: (e: Partial<StoryInfo>) => {
          return e.story_type === 2;
        },
        triggerFields: ['story_type'],
      },
      fieldName: 'serial_status',
      label: '连载状态',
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
      fieldName: 'is_vip',
      label: 'VIP',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '字数比例', value: 1 },
          { label: '段落文字', value: 2 },
          // { label: '内容章节', value: 3 },
        ],
      },
      dependencies: {
        show: (e: Partial<StoryInfo>) => {
          return e.is_vip === 1 && e.story_type === 1;
        },
        triggerFields: ['is_vip', 'story_type'],
      },
      fieldName: 'free_type',
      label: '截断类型',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '%',
        max: 100,
        min: 0,
        precision: 0,
        step: 1,
      },
      defaultValue: 20,
      dependencies: {
        show: (e: Partial<StoryInfo>) => {
          return e.is_vip === 1 && e.free_type === 1 && e.story_type === 1;
        },
        triggerFields: ['free_type', 'is_vip', 'story_type'],
      },
      fieldName: 'free_length',
      label: '免费比',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 4, minRows: 3 },
        placeholder:
          '请粘贴小说中的段落文字，注意避免重复，如重复取第1次出现位置截断',
        showCount: true,
      },
      dependencies: {
        show: (e: Partial<StoryInfo>) => {
          return e.is_vip === 1 && e.free_type === 2 && e.story_type === 1;
        },
        triggerFields: ['free_type', 'is_vip', 'story_type'],
      },
      fieldName: 'free_text',
      label: '截断段落',
      rules: 'required',
    },
    // {
    //   component: 'InputNumber',
    //   componentProps: {
    //     allowClear: true,
    //     max: 100,
    //     min: 1,
    //     placeholder: '请输入章节序号数字',
    //   },
    //   fieldName: 'free_chapter',
    //   label: '截断章节',
    //   rules: 'required',
    // },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 2 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 2,
      fieldName: 'is_contract',
      label: '是否签约',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '买断', value: 1 },
          { label: '分成', value: 2 },
        ],
      },
      defaultValue: 1,
      dependencies: {
        show: (e: Partial<StoryInfo>) => {
          return e.is_contract === 1;
        },
        triggerFields: ['is_contract'],
      },
      fieldName: 'type',
      label: '签约类型',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '%',
        max: 100,
        min: 0,
      },
      dependencies: {
        show: (e: Partial<StoryInfo>) => {
          return e.type === 2 && e.is_contract === 1;
        },
        triggerFields: ['type', 'is_contract'],
      },
      fieldName: 'proportion',
      label: '分成比例',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'cover_image',
        fileList: fileImageList,
        path: 'manage/story/cover',
        size: 5,
        title: '标准图，正方形，尺寸为：1：1',
      },
      disabledOnChangeListener: false,
      fieldName: 'cover_image',
      label: '封面',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'recommend_title',
      label: '推荐标语',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: UserUserInfo[]) => {
            return data?.map((item: UserUserInfo) => ({
              label: item?.lable,
              value: item?.user_id,
            }));
          },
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
        };
      },
      fieldName: 'user_id',
      label: '关联创作者',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: item?.album_name,
              value: item?.album_id,
            }));
          },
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
        };
      },
      fieldName: 'album_id',
      label: '关联剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'ApiSelect',
      componentProps: {
        afterFetch: (data: { items: StorySortInfo[] }) => {
          return data.items?.map((item: StorySortInfo) => ({
            label: item?.name,
            value: item?.id,
          }));
        },
        api: getStorySortListApi,
      },
      fieldName: 'user_story_sort_id',
      label: '上级分类',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: (value: any) => {
        if (value?.user_story_sort_id) {
          return {
            afterFetch: (data: { id: number; tag_value: string }[]) => {
              return data?.map((item: { id: number; tag_value: string }) => ({
                label: item?.tag_value,
                value: item?.tag_value,
              }));
            },
            api: getStorySortTagListApi,
            mode: 'multiple',
            params: {
              id: value?.user_story_sort_id,
            },
          };
        }
        return {};
      },
      dependencies: {
        show: (e: Partial<StoryInfo>) => {
          return e.user_story_sort_id;
        },
        triggerFields: ['user_story_sort_id'],
      },
      fieldName: 'tags',
      label: '标签',
    },
    {
      component: markRaw(TagsFields),
      componentProps: {
        defaultValue: keywordArr,
      },
      disabledOnChangeListener: false,
      fieldName: 'keywords',
      label: '关键词',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: getStorySourceListParams[] }) => {
            return data.items?.map((item: getStorySourceListParams) => ({
              label: item?.name,
              value: item?.id,
            }));
          },
          allowClear: true,
          api: getStorySourceListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            keyword.value = '';
          }, 500),
          onSearch: useDebounceFn((e: string) => {
            keyword.value = e;
          }, 500),
          params: {
            name: keyword.value,
          },
          renderComponentContent: () => {
            return {
              notFoundContent: fetching.value ? h(Spin) : undefined,
            };
          },
          showSearch: true,
        };
      },
      fieldName: 'source_id',
      label: '小说来源',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      fieldName: 'base_read_count',
      label: '基础阅读人数',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      fieldName: 'base_collection_count',
      label: '基础收藏人数',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 4, minRows: 3 },
        showCount: true,
      },
      fieldName: 'summary',
      label: '简介',
    },
  ].filter((item) => {
    if (item.fieldName === 'user_id') {
      return hasAccessByCodes(['user:user:index']);
    }
    return true;
  }),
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
      const formData = (await getValues()) as StoryInfo;
      formData.album_id = formData.album_id || 0;
      const params = {
        ...formData,
        info: {
          ...formData,
        },
        keywords: Array.isArray(formData.keywords)
          ? formData.keywords.join(',')
          : formData.keywords,
      };
      try {
        await (data.value.isUpdate
          ? updateStoryApi(params, data.value.row?.user_story_id)
          : createStoryApi(params));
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
        ...init.row?.info,
        ...init.row?.contract,
      });
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑小说' : '创建小说';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[30%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
