<script lang="ts" setup>
import type { VbenFormSchema } from '@vben/common-ui';
import type { Recordable } from '@vben/types';

import { computed, markRaw, ref, useTemplateRef } from 'vue';

import { AuthenticationCodeLogin, SliderCaptcha, z } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { smsSendApi } from '#/api';
import { useAuthStore } from '#/store';

defineOptions({ name: 'CodeLogin' });

const authStore = useAuthStore();
const loading = ref(false);
const CODE_LENGTH = 6;
const loginRef =
  useTemplateRef<InstanceType<typeof AuthenticationCodeLogin>>('loginRef');

const formSchema = computed((): VbenFormSchema[] => {
  return [
    {
      component: 'VbenInput',
      componentProps: {
        placeholder: $t('authentication.mobile'),
      },
      fieldName: 'mobile',
      label: $t('authentication.mobile'),
      rules: z
        .string()
        .min(1, { message: $t('authentication.mobileTip') })
        .refine((v) => /^\d{11}$/.test(v), {
          message: $t('authentication.mobileErrortip'),
        }),
    },
    {
      component: markRaw(SliderCaptcha),
      fieldName: 'captcha',
      rules: z.boolean().refine((value) => value, {
        message: $t('authentication.verifyRequiredTip'),
      }),
    },
    {
      component: 'VbenPinInput',
      componentProps: {
        codeLength: CODE_LENGTH,
        createText: (countdown: number) => {
          const text =
            countdown > 0
              ? $t('authentication.sendText', [countdown])
              : $t('authentication.sendCode');
          return text;
        },
        handleSendCode: async () => {
          loading.value = true;
          const formApi = loginRef.value?.getFormApi();
          if (!formApi) {
            loading.value = false;
            throw new Error('formApi is not ready');
          }
          // 先验证手机号和滑动验证码
          await formApi.validateField('mobile');
          await formApi.validateField('captcha');
          const isPhoneReady = await formApi.isFieldValid('mobile');
          const isCaptchaReady = await formApi.isFieldValid('captcha');
          if (!isPhoneReady || !isCaptchaReady) {
            loading.value = false;
            throw new Error('Phone number or captcha is not Ready');
          }
          const { mobile } = await formApi.getValues();
          try {
            await smsSendApi({ mobile });
          } catch {
            formApi
              ?.getFieldComponentRef<
                InstanceType<typeof SliderCaptcha>
              >('captcha')
              ?.resume();
            formApi.setFieldValue('captcha', false);
            throw new Error('Send code failed');
          } finally {
            loading.value = false;
          }
        },
        placeholder: $t('authentication.code'),
      },
      fieldName: 'code',
      label: $t('authentication.code'),
      rules: z.string().length(CODE_LENGTH, {
        message: $t('authentication.codeTip', [CODE_LENGTH]),
      }),
    },
  ];
});
/**
 * 异步处理登录操作
 * Asynchronously handle the login process
 * @param values 登录表单数据
 */
async function handleLogin(values: Recordable<any>) {
  loading.value = true;
  try {
    await authStore.authLogin({
      captcha: values.captcha,
      code: Number(values.code),
      mobile: values.mobile,
    });
  } catch {
    loginRef.value
      ?.getFormApi()
      ?.getFieldComponentRef<InstanceType<typeof SliderCaptcha>>('captcha')
      ?.resume();
    loginRef.value?.getFormApi()?.setFieldValue('captcha', false);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <AuthenticationCodeLogin
    ref="loginRef"
    :form-schema="formSchema"
    :loading="loading"
    @submit="handleLogin"
  />
</template>
