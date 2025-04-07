<script lang="ts" setup>
import type { AlbumGroupInfo } from '../../albumGroup/typings';
import type { AlbumCvFormData } from '../typings';

import { computed, h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAlbumCvApi,
  getAlbumGroupListApi,
  getUserUserListApi,
  updateAlbumCvApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const user_id = ref<string>('');
const org_id = ref<string>('');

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
      fieldName: 'info.nickname',
      label: '昵称',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumGroupInfo[] }) => {
            return data.items?.map((item: AlbumGroupInfo) => ({
              label: item?.name,
              value: item?.org_id,
            }));
          },
          allowClear: true,
          api: getAlbumGroupListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            org_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            org_id.value = value;
          }, 500),
          params: {
            cv_id: org_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'org_id',
      label: '组织',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: '男',
            value: 1,
          },
          {
            label: '女',
            value: 2,
          },
          {
            label: '未知',
            value: -1,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'info.sex',
      label: '性别',
    },
    {
      component: 'Input',
      fieldName: 'info.sound_ray',
      label: '声线地址',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: 'A',
            value: 'A',
          },
          {
            label: 'B',
            value: 'B',
          },
          {
            label: 'O',
            value: 'O',
          },
          {
            label: 'AB',
            value: 'AB',
          },
        ],
      },
      fieldName: 'info.blood_type',
      label: '血型',
    },
    {
      component: 'Input',
      fieldName: 'info.duty',
      label: '职业',
    },
    {
      component: 'DatePicker',
      fieldName: 'info.birthday',
      label: '生日',
    },
    {
      component: 'Input',
      fieldName: 'info.alias',
      label: '别名',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: {
          maxRows: 6,
          minRows: 3,
          showCount: true,
        },
      },
      fieldName: 'info.intro',
      label: '资料履历',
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
      const formData = (await getValues()) as AlbumCvFormData;
      try {
        await (data.value.isUpdate
          ? updateAlbumCvApi(formData, data.value.row?.cv_id)
          : createAlbumCvApi(formData));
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
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑Cv' : '创建Cv';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
