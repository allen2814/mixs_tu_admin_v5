import type { BaseListApiParams } from '../typings';

import type {
  AppActivityFormData,
  AppActivityInfo,
} from '#/views/app/appActivity/typings';

import { requestClient } from '../request';

/**
 * 获取活动位列表
 */
export async function getAppActivityListApi(params: BaseListApiParams) {
  return requestClient.get<AppActivityInfo[]>('/featured/banner/index', {
    params,
  });
}

/**
 * 创建活动位
 */
export async function createAppActivityApi(params: AppActivityFormData) {
  return requestClient.post(`/featured/banner/save`, params);
}

/**
 * 编辑活动位
 */
export async function updateAppActivityApi(
  params: AppActivityFormData,
  ids: number,
) {
  return requestClient.put(`/featured/banner/update/${ids}`, params);
}

/**
 * 删除活动位
 */
export async function deleteAppActivityApi(params: { ids: number }) {
  return requestClient.delete('/featured/banner/delete', { params });
}
