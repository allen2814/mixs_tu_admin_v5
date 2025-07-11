<script lang="ts" setup>
import type { UserUserFormData } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useAccess } from '@vben/access';
import { useVbenModal, z } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createUserUserApi, updateUserUserApi } from '#/api';

import UserTwoFields from '../modules/usertwoFields.vue';

const { hasAccessByCodes } = useAccess();

const isGolden = computed(() => {
  return hasAccessByCodes(['*', 'user:user:golden']);
});

const data = ref<any>({});

const schema = computed(() => {
  return [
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
      fieldName: 'egold_type_',
      label: '胡萝卜',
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
          return data.value.isUpdate && isGolden.value;
        },
        triggerFields: ['isUpdate'],
      },
      disabledOnChangeListener: false,
      fieldName: 'golden_turnip_',
      label: '金萝卜',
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
      fieldName: 'month_type_',
      label: '广播剧vip天数',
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
      fieldName: 'story_vip_',
      label: '小说VIP天数',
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
      fieldName: 'month_svip_',
      label: 'SVIP天数',
      rules: z.tuple([
        z.string(),
        z.number({
          invalid_type_error: '请输入有效的数字',
          required_error: '请输入数量',
        }),
      ]),
    },
  ].filter((item) => {
    const baseArray = ['nickname', 'mobile', 'info.sex', 'sign'];
    const rechargeArray = ['golden_turnip_', 'egold_type_', ...baseArray];
    const memberArray = [
      'month_svip_',
      'story_vip_',
      'month_type_',
      ...baseArray,
    ];
    if (data.value.type === 'create') {
      return true;
    }
    if (data.value.type === 'update') {
      return rechargeArray.includes(item.fieldName);
    }
    if (data.value.type === 'member') {
      return memberArray.includes(item.fieldName);
    }
    return false;
  });
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['egold_type_', ['egold_type', 'egold'], null],
    ['golden_turnip_', ['golden_type', 'golden_turnip'], null],
    ['story_vip_', ['story_vip_type', 'story_vip'], null],
    ['month_type_', ['month_type', 'month'], null],
    ['month_svip_', ['month_svip', 'svip_days'], null],
  ],
  layout: 'horizontal',
  schema,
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
      };
      const path =
        data.value.type === 'update'
          ? '/user/user/update'
          : '/user/user/update/member';
      if (isGolden.value) {
        await updateUserUserApi(
          params,
          data.value.row?.user_id,
          '/user/user/update/golden',
        );
      }
      try {
        await (data.value.isUpdate
          ? updateUserUserApi(params, data.value.row?.user_id, path)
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
      setValues(init.row);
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
