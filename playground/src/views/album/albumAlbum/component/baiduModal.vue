<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { getAlbumBaiduDetailApi, updateAlbumBaiduApi } from '#/api';

const data = ref<any>({});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 5, minRows: 3 },
        placeholder: '请输入要求文案',
        showCount: true,
      },
      fieldName: 'content',
      label: '要求文案',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入网盘地址',
      },
      fieldName: 'url',
      label: '网盘地址',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入提取码',
      },
      fieldName: 'code',
      label: '提取码',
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
      const formData = (await getValues()) as {
        code?: string;
        content?: string;
        url: string;
      };
      try {
        await updateAlbumBaiduApi(formData, data.value.album_id);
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
      try {
        const res = await getAlbumBaiduDetailApi(init.album_id);
        setValues(res);
      } catch (error) {
        console.error(error);
        message.error('获取详情失败');
      }
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="推广网盘编辑">
    <BaseForm class="mt-2" />
  </Modal>
</template>
