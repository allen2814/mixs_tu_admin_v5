import type { UserInfo } from '@vben/types';

import { API_VERSION_1 } from '@vben/constants';

import { requestClient } from '#/api/request';

/**
 * 获取登录用户信息
 */
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>(`/system/getUserInfo/${API_VERSION_1}`);
}
