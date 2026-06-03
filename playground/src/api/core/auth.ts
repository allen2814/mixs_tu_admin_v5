import { API_VERSION_1 } from '@vben/constants';

import Cookies from 'js-cookie';

import { baseRequestClient, requestClient } from '#/api/request';

export namespace AuthApi {
  /** 登录接口参数 */
  export interface LoginParams {
    code?: string;
    mobile?: string;
    password?: string;
    phoneNumber?: string;
    username?: string;
  }

  /** 登录接口返回值 */
  export interface LoginResult {
    token: string;
  }

  /** 发送验证码接口参数 */
  export interface SmsSendParams {
    mobile: string;
  }

  /** 发送验证码接口返回值 */
  export interface SmsSendResult {
    message?: string;
    success: boolean;
  }

  /** 验证码登录接口参数 */
  export interface SmsLoginParams {
    captcha: boolean;
    code: number;
    mobile: string;
  }

  /** 验证码登录接口返回值 */
  export interface SmsLoginResult {
    token: string;
  }

  export interface RefreshTokenResult {
    data: string;
    status: number;
  }
}

/**
 * 登录
 */
export async function loginApi(
  data: AuthApi.LoginParams,
  url: string = '/system/login',
) {
  return requestClient.post<AuthApi.LoginResult>(url, data);
}

/**
 * 发送验证码
 */
export async function smsSendApi(data: AuthApi.SmsSendParams) {
  return requestClient.post<AuthApi.SmsSendResult>('/system/smsSend', data);
}

/**
 * 刷新accessToken
 */
export async function refreshTokenApi() {
  return baseRequestClient.post<AuthApi.RefreshTokenResult>(
    '/auth/refresh',
    null,
    {
      withCredentials: true,
    },
  );
}

/**
 * 退出登录
 */
export async function logoutApi() {
  Cookies.remove('accessToken', { domain: 'mixs.cn' });
  // 触发跨标签页同步
  const syncData = {
    timestamp: Date.now(),
    token: null,
    type: 'TOKEN_CHANGE',
  };
  localStorage.setItem('vben_token_sync', JSON.stringify(syncData));
  setTimeout(() => {
    localStorage.removeItem('vben_token_sync');
  }, 100);

  return baseRequestClient.post('/system/logout', {
    withCredentials: true,
  });
}

/**
 * 获取用户权限码
 */
export async function getAccessCodesApi() {
  return requestClient.get<string[]>(`/system/getPermCode/${API_VERSION_1}`);
}
