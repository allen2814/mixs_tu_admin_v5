<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';
import { getAlbumCopyrightApi } from '#/api';

const data = ref<any>({});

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
      fieldName: 'copyright_source',
      label: '版权来源',
    },
    {
      component: 'Input',
      componentProps: {
        disabled: true,
      },
      fieldName: 'start_time',
      label: '开始时间',
    },
    {
      component: 'Input',
      componentProps: {
        disabled: true,
      },
      fieldName: 'end_time',
      label: '结束时间',
    },
    {
      component: 'Input',
      componentProps: {
        disabled: true,
      },
      fieldName: 'copyright_file',
      label: '版权文件',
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
    data.value.reload?.();
    modalApi.close();
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      const res = await getAlbumCopyrightApi(init.album_id);
      setValues(res);
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="版权信息">
    <BaseForm class="mt-2">
      <template #copyright_file="slotProps">
        <a
          :href="slotProps?.copyright_file"
          target="_blank"
          class="text-blue-500"
          style="cursor: pointer"
        >
          查看
        </a>
      </template>
    </BaseForm>
  </Modal>
</template>
