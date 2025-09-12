<script lang="ts" setup>
import type { AlbumTeamInfo } from '../../albumTeam/typings';
import type { AlbumTeamBind } from '../typings';

import { h, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  albumTeamBindApi,
  getAlbumTeamBindListApi,
  getAlbumTeamListApi,
} from '#/api';

const data = ref<any>({});
const fetching = ref(false);
const user_product_team_id = ref<string>('');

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
          afterFetch: (data: { items: AlbumTeamInfo[] }) => {
            return data.items?.map((item: AlbumTeamInfo) => ({
              label: item?.nickname,
              value: item?.user_product_team_id,
            }));
          },
          allowClear: true,
          api: getAlbumTeamListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            user_product_team_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            user_product_team_id.value = value;
          }, 500),
          params: {
            keyword: user_product_team_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'user_product_team_id',
      label: '制作组',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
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
      const formData = (await getValues()) as AlbumTeamBind;
      try {
        await albumTeamBindApi({
          album_id: data.value?.album_id,
          user_product_team_id: formData.user_product_team_id || 0,
        });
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
      const res = await getAlbumTeamBindListApi(init.album_id);
      setValues({
        user_product_team_id: res?.team_id,
      });
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="制作组绑定">
    <BaseForm class="mt-2" />
  </Modal>
</template>
