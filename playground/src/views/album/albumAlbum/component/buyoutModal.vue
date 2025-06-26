<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAlbumBuyoutSettingApi,
  getAlbumBuyoutSettingApi,
  getAlbumBuyoutYearsApi,
} from '#/api';

const data = ref<any>({});
const yearOptions = ref<any[]>([]);

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '开启', value: 1 },
          { label: '关闭', value: 2 },
        ],
      },
      defaultValue: 2,
      fieldName: 'status',
      label: '是否启用',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        disabled: true,
        options: yearOptions,
        placeholder: '需要先填写版权信息',
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1;
        },
        triggerFields: ['status'],
      },
      fieldName: 'years',
      help: '需要先填写版权信息，如果未填写会导致买断年限无法选择',
      label: '买断年限',
      rules: 'required',
      suffix: '年',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1;
        },
        triggerFields: ['status'],
      },
      fieldName: 'price',
      label: '买断价格',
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
      const formData = await getValues();
      try {
        const params = {
          data: [
            {
              price: formData.price,
              years: formData.years,
            },
          ],
          status: formData.status,
          years: [formData.years],
        };
        await createAlbumBuyoutSettingApi({
          ...params,
          album_id: data.value?.album_id,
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
      const [res, yearRes] = await Promise.all([
        getAlbumBuyoutSettingApi(init.album_id),
        getAlbumBuyoutYearsApi({
          type: 1,
          type_id: init.album_id,
        }),
      ]);
      yearOptions.value = [
        {
          label: `${yearRes.years === 0 ? '不限' : `${yearRes?.years}年`}`,
          value: yearRes.years,
        },
      ];
      const formData = {
        ...res,
        price: res.data[0]?.price,
        status: res.status,
        years: yearRes.years < 0 ? undefined : yearRes.years,
      };
      setValues(formData);
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="买断设置">
    <BaseForm class="mt-2" />
  </Modal>
</template>
