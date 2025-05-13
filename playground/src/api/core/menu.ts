import type { RouteRecordStringComponent } from '@vben/types';

import { API_VERSION_1 } from '@vben/constants';

import { requestClient } from '#/api/request';

/**
 * 获取用户所有菜单
 */
export async function getAllMenusApi() {
  return requestClient.get<RouteRecordStringComponent[]>(
    `/system/getMenuList/${API_VERSION_1}`,
  );
}
