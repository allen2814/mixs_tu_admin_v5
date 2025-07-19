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
  if (accessStore.accessToken) {
    Cookies.set('accessToken', accessStore.accessToken, { domain: 'mixs.cn' });
  } else {
    Cookies.remove('accessToken', { domain: 'mixs.cn' });
  }
  return requestClient.get<UserInfo>(`/system/getUserInfo/${API_VERSION_1}`);
}
