<script setup lang="ts">
import { computed } from 'vue';

import { ProfileSecuritySetting } from '@vben/common-ui';

const formSchema = computed(() => {
  return [
    {
      description: '当前密码强度：强',
      fieldName: 'accountPassword',
      label: '账户密码',
      value: true,
    },
    {
      description: '已绑定手机：138****8293',
      fieldName: 'securityPhone',
      label: '密保手机',
      value: true,
    },
    {
      description: '未设置密保问题，密保问题可有效保护账户安全',
      fieldName: 'securityQuestion',
      label: '密保问题',
      value: true,
    },
    {
      description: '已绑定邮箱：ant***sign.com',
      fieldName: 'securityEmail',
      label: '备用邮箱',
      value: true,
    },
    {
      description: '未绑定 MFA 设备，绑定后，可以进行二次确认',
      fieldName: 'securityMfa',
      label: 'MFA 设备',
      value: false,
    },
  ];
});
</script>
<template>
  <ProfileSecuritySetting :form-schema="formSchema" />
</template>
