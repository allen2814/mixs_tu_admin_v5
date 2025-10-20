<script lang="ts" setup>
import type { AlbumRoleFormData } from '../typings';

import { h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAlbumRoleApi,
  getAlbumRoleSelectListApi,
  updateAlbumRoleApi,
} from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const role_id = ref<string>('');
const fetching = ref(false);

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [['cron_rule', ['cron_rule_date', 'cron_rule_time'], null]],
  layout: 'horizontal',
  schema: [
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '新增',
            value: 1,
          },
          {
            label: '选择已有',
            value: 2,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'type',
      label: '方式',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { name: string; role_id: number }[]) => {
            return data.map((item: { name: string; role_id: number }) => ({
              label: item.name,
              value: item.role_id,
            }));
          },
          allowClear: true,
          api: getAlbumRoleSelectListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            role_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            role_id.value = value;
          }, 500),
          params: {
            search_key: role_id.value,
          },
          showSearch: true,
        };
      },
      dependencies: {
        show: (e: Partial<AlbumRoleFormData>) => {
          return e.type === 2;
        },
        triggerFields: ['type'],
      },
      fieldName: 'role_id',
      label: '角色',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'avatar',
        path: 'manage/album/sound/cover',
      },
      dependencies: {
        show: (e: Partial<AlbumRoleFormData>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'avatar',
      label: '角色头像',
    },
    {
      component: 'Input',
      dependencies: {
        show: (e: Partial<AlbumRoleFormData>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      fieldName: 'name',
      label: '角色名称',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      fieldName: 'sort_order',
      help: '数值越小越靠前',
      label: '排序',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '是',
            value: 1,
          },
          {
            label: '否',
            value: 0,
          },
        ],
      },
      defaultValue: 1,
      dependencies: {
        show: (e: Partial<AlbumRoleFormData>) => {
          return e.type === 1;
        },
        triggerFields: ['type'],
      },
      fieldName: 'is_feeding',
      label: '允许投喂',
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
      const formData = await getValues();
      try {
        const params = {
          album_id: data.value.album_id,
          role: { ...formData, sort_order: undefined },
          ...formData,
        } as any;
        await (data.value.isUpdate
          ? updateAlbumRoleApi(params, data.value?.row?.role_id)
          : createAlbumRoleApi(params));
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
        ...init.row.role,
      });
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="创建角色" class="w-[30%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
