import type { BaseListApiParams } from '../typings';

import type {
  AppRingtoneCategoryFormData,
  AppRingtoneCategoryInfo,
} from '#/views/app/appRingtoneCategory/typings';

import { requestClient } from '../request';

/**
 * 铃声分类列表
 */
export async function getAppRingtoneCategoryListApi(
  params?: BaseListApiParams,
) {
  return requestClient.get<AppRingtoneCategoryInfo[]>(
    '/app/ringtone/category/index',
    { params },
  );
}

/**
 * 新增铃声分类
 */
export async function createAppRingtoneCategoryApi(
  params: AppRingtoneCategoryFormData,
) {
  return requestClient.post('/app/ringtone/category/save', params);
}

/**
 * 更新铃声分类
 */
export async function updateAppRingtoneCategoryApi(
  params: AppRingtoneCategoryFormData,
  id: number,
) {
  return requestClient.put(`/app/ringtone/category/update/${id}`, params);
}

/**
 * 删除铃声分类
 */
export async function deleteAppRingtoneCategoryApi(data: { ids: number }) {
  return requestClient.delete('/app/ringtone/category/delete', { data });
}
