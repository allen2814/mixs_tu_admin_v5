import type { BaseListApiParams } from '../typings';

import type { AppVersionFormData } from '#/views/app/appVersion/typings';
import type { CopyrightInfo } from '#/views/copyright/components/typings';

import { requestClient } from '../request';

/**
 * 获取版本列表
 */
export async function getAppVersionListApi(params: BaseListApiParams) {
  return requestClient.get<CopyrightInfo[]>('/app/copyright/index', { params });
}

/**
 * 创建版本
 */
export async function createAppVersionApi(params: AppVersionFormData) {
  return requestClient.post(`/app/copyright/save`, params);
}

/**
 * 编辑版本
 */
export async function updateAppVersionApi(
  params: AppVersionFormData,
  ids: number,
) {
  return requestClient.put(`/app/copyright/update/${ids}`, params);
}

/**
 * 删除版本
 */
export async function deleteAppVersionApi(data: { ids: number }) {
  return requestClient.delete('/app/copyright/delete', { data });
}

/**
 * 获取最新版本号
 */
export async function getLatestVersionApi() {
  return requestClient.get<{ version: string }>('/app/copyright/version');
}
