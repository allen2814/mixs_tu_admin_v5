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
      fieldName: 'platform',
      label: '授权平台',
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
      const platformMap = {
        1: '端内平台',
        2: '端外平台',
        3: '端原生平台',
      };
      const platform = Array.isArray(res.platform)
        ? res.platform
            .map(
              (p: number) =>
                platformMap[Number(p) as keyof typeof platformMap] ||
                '未知平台',
            )
            .join('、')
        : platformMap[res.platform as keyof typeof platformMap] || '未知平台';
      setValues({ ...res, platform });
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="版权信息">
    <BaseForm class="mt-2">
      <template #copyright_file="slotProps">
        <a
          v-if="slotProps?.copyright_file"
          :href="slotProps?.copyright_file"
          target="_blank"
          class="text-blue-500"
          style="cursor: pointer"
        >
          查看
        </a>
        <span v-else>暂无版权文件</span>
      </template>
    </BaseForm>
  </Modal>
</template>
