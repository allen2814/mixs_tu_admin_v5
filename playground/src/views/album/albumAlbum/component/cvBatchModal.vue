<script lang="ts" setup>
import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';
import UploadFile from '#/views/common/upload/uploadFile.vue';

const data = ref<any>({});

const album_id = computed(() => data.value?.album_id);

const [BaseForm, { setValues }] = useVbenForm({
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
        disabled: true,
      },
      fieldName: 'album_name',
      label: '剧集',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        disabled: true,
      },
      fieldName: 'album_id',
      label: '剧集ID',
      rules: 'required',
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['.xlsx'],
        params: {
          album_id,
        },
        path: '/album/cv/import',
        service: true,
      },

      fieldName: 'file',
      label: '文件',
    },
  ],
  showDefaultActions: false,
});

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    data.value.reload?.();
    modalApi.close();
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      setValues({
        album_id: init.album_id,
        album_name: init.album_name,
      });
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="批量上传">
    <BaseForm class="mt-2" />
  </Modal>
</template>
