import type { UserInfo } from '@vben/types';

import { API_VERSION_1 } from '@vben/constants';
import { useAccessStore } from '@vben/stores';

import Cookies from 'js-cookie';

import { requestClient } from '#/api/request';

/**
 * 获取登录用户信息
 */
export async function getUserInfoApi() {
  const accessStore = useAccessStore();
  const currentToken = accessStore.accessToken;

  if (currentToken) {
    Cookies.set('accessToken', currentToken, { domain: 'mixs.cn' });
    // 触发跨标签页同步
    triggerCrossTabSync(currentToken);
  } else {
    Cookies.remove('accessToken', { domain: 'mixs.cn' });
    // 触发跨标签页同步
    triggerCrossTabSync(null);
  }

  return requestClient.get<UserInfo>(`/system/getUserInfo/${API_VERSION_1}`);
}

/**
 * 触发跨标签页同步
 */
function triggerCrossTabSync(token: null | string) {
  const syncData = {
    timestamp: Date.now(),
    token,
    type: 'TOKEN_CHANGE',
  };

  localStorage.setItem('vben_token_sync', JSON.stringify(syncData));
  setTimeout(() => {
    localStorage.removeItem('vben_token_sync');
  }, 100);
}

/**
 * 更新用户信息
 */
export async function updateUserInfoApi(data: Record<string, any>) {
  return requestClient.post<UserInfo>('/system/user/updateInfo', data);
}
