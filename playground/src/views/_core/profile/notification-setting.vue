<script setup lang="ts">
import { computed } from 'vue';

import { ProfileNotificationSetting } from '@vben/common-ui';

const formSchema = computed(() => {
  return [
    {
      description: '其他用户的消息将以站内信的形式通知',
      fieldName: 'accountPassword',
      label: '账户密码',
      value: true,
    },
    {
      description: '系统消息将以站内信的形式通知',
      fieldName: 'systemMessage',
      label: '系统消息',
      value: true,
    },
    {
      description: '待办任务将以站内信的形式通知',
      fieldName: 'todoTask',
      label: '待办任务',
      value: true,
    },
  ];
});
</script>
<template>
  <ProfileNotificationSetting :form-schema="formSchema" />
</template>
