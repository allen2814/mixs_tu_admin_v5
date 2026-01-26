import type { BaseListApiParams } from '../typings';

import type {
  AppDecorateFormData,
  AppDecorateInfo,
} from '#/views/app/appDecorate/typings';

import { requestClient } from '../request';

interface AppDecorateListParams extends BaseListApiParams {
  id?: number;
  name?: string;
  status?: number;
  type?: number;
}

/**
 * 获取装扮管理列表
 */
export async function getAppDecorateListApi(params: AppDecorateListParams) {
  return requestClient.get<AppDecorateInfo[]>('/app/identity-nameplate/index', {
    params,
  });
}

/**
 * 创建装扮
 */
export async function createAppDecorateApi(params: AppDecorateFormData) {
  return requestClient.post(`/app/identity-nameplate/save`, params);
}

/**
 * 编辑装扮
 */
export async function updateAppDecorateApi(
  params: AppDecorateFormData,
  id: number,
) {
  return requestClient.put(`/app/identity-nameplate/update/${id}`, params);
}

/**
 * 删除装扮
 */
export async function deleteAppDecorateApi(data: { ids: number }) {
  return requestClient.delete('/app/identity-nameplate/delete', { data });
}

/**
 * 更新装扮状态（上下架）
 */
export async function changeAppDecorateStatusApi(id: number, status: number) {
  return requestClient.put(`/app/identity-nameplate/change/status/${id}`, {
    status,
  });
}
