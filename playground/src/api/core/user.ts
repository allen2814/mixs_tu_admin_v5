import type { UserInfo } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取登录用户信息
 */
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/system/getUserInfo');
}
