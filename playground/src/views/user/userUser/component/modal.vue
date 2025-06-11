<script lang="ts" setup>
import type { UserUserFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal, z } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createUserUserApi, updateUserUserApi } from '#/api';

import UserTwoFields from '../modules/usertwoFields.vue';

const data = ref<any>({});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [],
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        maxLength: 30,
      },
      dependencies: {
        show: () => {
          return !data.value.isUpdate;
        },
        triggerFields: ['isUpdate'],
      },
      fieldName: 'nickname',
      label: '昵称',
      rules: z.string().max(30, '昵称长度不能超过30个字符'),
    },
    {
      component: 'InputNumber',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'mobile',
      label: '手机号',
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          {
            label: '男',
            value: 1,
          },
          {
            label: '女',
            value: 0,
          },
        ],
      },
      dependencies: {
        show: () => {
          return data.value.isUpdate;
        },
        triggerFields: ['isUpdate'],
      },
      fieldName: 'info.sex',
      label: '性别',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autosize: { maxRows: 6, minRows: 4 },
        showCount: true,
      },
      dependencies: {
        show: () => {
          return !data.value.isUpdate;
        },
        triggerFields: ['isUpdate'],
      },
      fieldName: 'sign',
      label: '签名',
    },
    {
      component: markRaw(UserTwoFields),
      defaultValue: ['add', 0],
      dependencies: {
        show: () => {
          return data.value.isUpdate;
        },
        triggerFields: ['isUpdate'],
      },
      disabledOnChangeListener: false,
      fieldName: 'egold_type',
      label: '币',
      rules: z.tuple([
        z.string(),
        z.number({
          invalid_type_error: '请输入有效的数字',
          required_error: '请输入数量',
        }),
      ]),
    },
    {
      component: markRaw(UserTwoFields),
      defaultValue: ['add', 0],
      dependencies: {
        show: () => {
          return data.value.isUpdate;
        },
        triggerFields: ['isUpdate'],
      },
      disabledOnChangeListener: false,
      fieldName: 'coupon_type',
      label: '券',
      rules: z.tuple([
        z.string(),
        z.number({
          invalid_type_error: '请输入有效的数字',
          required_error: '请输入数量',
        }),
      ]),
    },
    {
      component: markRaw(UserTwoFields),
      defaultValue: ['add', 0],
      dependencies: {
        show: () => {
          return data.value.isUpdate;
        },
        triggerFields: ['isUpdate'],
      },
      disabledOnChangeListener: false,
      fieldName: 'yp_type',
      label: '月票',
      rules: z.tuple([
        z.string(),
        z.number({
          invalid_type_error: '请输入有效的数字',
          required_error: '请输入数量',
        }),
      ]),
    },
    {
      component: markRaw(UserTwoFields),
      defaultValue: ['add', 0],
      dependencies: {
        show: () => {
          return data.value.isUpdate;
        },
        triggerFields: ['isUpdate'],
      },
      disabledOnChangeListener: false,
      fieldName: 'month_type',
      label: '包月天数',
      rules: z.tuple([
        z.string(),
        z.number({
          invalid_type_error: '请输入有效的数字',
          required_error: '请输入数量',
        }),
      ]),
    },
    {
      component: markRaw(UserTwoFields),
      defaultValue: ['add', 0],
      dependencies: {
        show: () => {
          return data.value.isUpdate;
        },
        triggerFields: ['isUpdate'],
      },
      disabledOnChangeListener: false,
      fieldName: 'month_svip',
      label: 'SVIP天数',
      rules: z.tuple([
        z.string(),
        z.number({
          invalid_type_error: '请输入有效的数字',
          required_error: '请输入数量',
        }),
      ]),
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
      const formData = (await getValues()) as UserUserFormData;
      const params = {
        ...formData,
        coupon: formData.coupon_type[1],
        coupon_type: formData.coupon_type[0],
        egold: formData.egold_type[1],
        egold_type: formData.egold_type[0],
        month: formData.month_type[1],
        month_svip: formData.month_svip[0],
        month_type: formData.month_type[0],
        svip: formData.month_svip[1],
        yp: formData.yp_type[1],
        yp_type: formData.yp_type[0],
      };
      try {
        await (data.value.isUpdate
          ? updateUserUserApi(params, data.value.row?.user_id)
          : createUserUserApi(params));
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
      });
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑用户' : '创建用户';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
