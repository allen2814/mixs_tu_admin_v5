<script lang="ts" setup>
import type { AppCustomerFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAppCustomerApi, updateAppCustomerApi } from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fileImageList = computed(() => {
  const { row } = data.value;
  return row?.avatar ? [{ url: row?.avatar }] : [];
});

const formSchema = computed(() => {
  const isUpdate = !!data.value?.isUpdate;
  return [
    {
      component: 'Select',
      componentProps: {
        options: [
          {
            label: 'APP',
            value: 'app',
          },
          {
            label: '微信',
            value: 'wx',
          },
          {
            label: 'Web',
            value: 'web',
          },
          {
            label: '小程序',
            value: 'mini',
          },
        ],
      },
      fieldName: 'platform',
      label: '平台',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '平台客服', value: 1 },
          // { label: '销售', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'kefu_type',
      label: '类型',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '客服名称',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'avatar',
        fileList: fileImageList,
        path: 'manage/app/customer/avatar',
        size: 5,
        title: '客服头像',
      },
      disabledOnChangeListener: false,
      fieldName: 'avatar',
      label: '客服头像',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '平台客服',
            value: 1,
          },
          // {
          //   label: '销售',
          //   value: 2,
          // },
        ],
      },
      defaultValue: 1,
      fieldName: 'type',
      label: '客服类型',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'username',
      label: '客服账号',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: isUpdate ? '不填写则使用原密码' : '请填写',
        type: 'password',
        ...(isUpdate ? { allowClear: true } : {}),
      },
      fieldName: 'password',
      label: '客服密码',
      ...(isUpdate ? {} : { rules: 'required' as const }),
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '启用',
            value: 1,
          },
          {
            label: '禁用',
            value: 2,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        rows: 3,
        type: 'textarea',
      },
      fieldName: 'remark',
      label: '备注',
    },
  ];
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: formSchema as any,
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
      const values = (await getValues()) as AppCustomerFormData & {
        password?: string;
      };
      let formData: AppCustomerFormData & { password?: string } = { ...values };
      if (
        data.value.isUpdate &&
        (!formData.password || !String(formData.password).trim())
      ) {
        const { password: _p, ...rest } = formData;
        formData = rest as AppCustomerFormData;
      }
      try {
        await (data.value.isUpdate
          ? updateAppCustomerApi(formData, data.value.row?.id)
          : createAppCustomerApi(formData));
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
      if (init.isUpdate) {
        const { password: _pwd, ...rowRest } = init.row ?? {};
        setValues({
          ...rowRest,
          password: '',
          type: init.row?.type ?? 1,
        });
      } else {
        setValues({
          password: '',
          status: 1,
          type: init.defaultKefuType ?? 1,
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑客服' : '新增客服';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
