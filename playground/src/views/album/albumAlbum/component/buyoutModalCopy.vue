<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAlbumBuyoutSettingApi, getAlbumBuyoutSettingApi } from '#/api';

const data = ref<any>({});
const yearOptions = [
  {
    label: '永久',
    price_0: undefined,
    svip_price_0: undefined,
    value: 0,
    vip_price_0: undefined,
  },
  {
    label: '3年',
    price_3: undefined,
    svip_price_3: undefined,
    value: 3,
    vip_price_3: undefined,
  },
  {
    label: '5年',
    price_5: undefined,
    svip_price_5: undefined,
    value: 5,
    vip_price_5: undefined,
  },
];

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
        mode: 'multiple',
        options: yearOptions,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1;
        },
        triggerFields: ['status'],
      },
      fieldName: 'years',
      label: '买断年限',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: (values: any) => {
        return {
          options: yearOptions.filter((option) =>
            values.years?.includes(option.value),
          ),
        };
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.years?.length > 0;
        },
        triggerFields: ['status', 'years'],
      },
      fieldName: 'buyout_price',
      help: '买断价格配置，可进行定价额和会员定价设置',
      label: '买断价格',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 0;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `price_0`,
      label: '永久定价额',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 0;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `vip_price_0`,
      label: '永久VIP定价',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 0;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `svip_price_0`,
      label: '永久SVIP定价',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 3;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `price_3`,
      label: '3年定价额',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 3;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `vip_price_3`,
      label: '3年VIP定价',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 3;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `svip_price_3`,
      label: '3年SVIP定价',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 5;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `price_5`,
      label: '5年定价额',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 5;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `vip_price_5`,
      label: '5年VIP定价',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      dependencies: {
        show: (values: any) => {
          return values.status === 1 && values.buyout_price === 5;
        },
        triggerFields: ['status', 'buyout_price'],
      },
      fieldName: `svip_price_5`,
      label: '5年SVIP定价',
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
          data: yearOptions
            .map((item) => ({
              price: formData[`price_${item.value}`],
              svip_price: formData[`svip_price_${item.value}`],
              vip_price: formData[`vip_price_${item.value}`],
              years: item.value,
            }))
            .filter((item) => item.price),
          status: formData.status,
          years: formData.years,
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
      const res = await getAlbumBuyoutSettingApi(init.album_id);

      // 处理data数组中的数据
      const formData = {
        ...res,
        status: res.status,
        years: res.years,
      };
      // 将data数组中的价格和会员折扣信息映射到对应的字段
      res.data?.forEach((item: any) => {
        formData[`price_${item.years}`] = item.price;
        formData[`vip_price_${item.years}`] = item.vip_price;
        formData[`svip_price_${item.years}`] = item.svip_price;
      });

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
