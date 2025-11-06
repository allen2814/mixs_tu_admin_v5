<script lang="ts" setup>
import type { AlbumTeamFormData } from '../typings';

import { computed, h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAlbumTeamApi,
  getUserUserListApi,
  updateAlbumTeamApi,
} from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fetching = ref(false);
const user_id = ref<string>('');

const fileList = computed(() => {
  const { row } = data.value;
  return row?.avatar
    ? [{ url: row?.avatar }]
    : [{ url: 'https://oss-api-user.zuidie.net/default-avatar.png' }];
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
          afterFetch: (data: { name: string; user_id: number }[]) => {
            return data.map((item: { name: string; user_id: number }) => ({
              label: item.name,
              value: item.user_id,
            }));
          },
          allowClear: true,
          api: getUserUserListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            user_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            user_id.value = value;
          }, 500),
          params: {
            search_key: user_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'user_id',
      label: '用户',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'nickname',
      label: '名称',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        fileList,
        height: 336,
        path: 'manage/album/team/avatar',
        size: 5,
        title: '标准图，正方形，尺寸为：336*336',
        width: 336,
      },
      disabledOnChangeListener: false,
      fieldName: 'avatar',
      formItemClass: 'col-span-1',
      label: '头像',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        maxlength: 100,
        showCount: true,
      },
      defaultValue: '暂无简介',
      fieldName: 'intro',
      label: '简介',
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
      const formData = (await getValues()) as AlbumTeamFormData;
      try {
        await (data.value.isUpdate
          ? updateAlbumTeamApi(formData, data.value.row?.user_product_team_id)
          : createAlbumTeamApi(formData));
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
        avatar:
          init.row?.avatar ||
          'https://oss-api-user.zuidie.net/default-avatar.png',
        intro: init.row?.intro || '暂无简介',
      });
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑制作组' : '创建制作组';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
