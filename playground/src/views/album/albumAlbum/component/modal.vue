<script lang="ts" setup>
import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';

import { createAlbumSchema } from '../formData';

const data = ref<any>({});

const [BaseForm, { setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: createAlbumSchema,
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
      // const formData = await getValues();
      try {
        // const sortInfo: AlbumSortInfo = {
        //   intro: formData.intro,
        //   name: formData.name,
        //   parent_id: formData.parent_id,
        //   sort_order: formData.sort_order,
        // };
        // await (data.value.isUpdaye
        //   ? updateSortApi(sortInfo, data.value.row?.id)
        //   : createSortApi(sortInfo));
        // message.success('操作成功');
        // modalApi.close();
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
        parent_id: init.row?.parent_id || undefined,
      });
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑广播剧' : '创建广播剧';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[30%]">
    <BaseForm class="mt-10" />
  </Modal>
</template>
