<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import {
  createStorySortTagApi,
  deleteStorySortTagApi,
  getStorySortTagListApi,
} from '#/api';
import TagEdit from '#/views/components/tagEdit/index.vue';

const data = ref<any>();

const tagApis = {
  addApi: (params: any) =>
    createStorySortTagApi({ ...params, sort_id: data.value?.row?.id }),
  deleteApi: deleteStorySortTagApi,
  fetchApi: (params: any) =>
    getStorySortTagListApi({ ...params, id: data.value?.row?.id }),
};

const [Drawer, drawerApi] = useVbenDrawer({
  header: false,
  onCancel() {
    data.value.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    data.value.reload?.();
    drawerApi.close();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      data.value = drawerApi.getData<Record<string, any>>();
    }
  },
});
</script>
<template>
  <Drawer class="w-[50%]" destroy-on-close>
    <TagEdit
      :apis="tagApis"
      title="标签管理"
      :row-id="data.value?.row?.id"
      display-key="tag_value"
    />
  </Drawer>
</template>
