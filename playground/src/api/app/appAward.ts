import type { BaseListApiParams } from '../typings';

import type {
  AppAwardFormData,
  AppAwardInfo,
} from '#/views/app/appAward/typings';

import { requestClient } from '../request';

interface AppAwardListParams extends BaseListApiParams {
  name: string;
}

/**
 * 获取规则管理列表
 */
export async function getAppAwardListApi(params: AppAwardListParams) {
  return requestClient.get<AppAwardInfo[]>('/activity/award/index', {
    params,
  });
}

/**
 * 创建规则
 */
export async function createAppAwardApi(params: AppAwardFormData) {
  return requestClient.post(`/activity/award/save`, params);
}

/**
 * 编辑规则
 */
export async function updateAppAwardApi(params: AppAwardFormData, ids: number) {
  return requestClient.put(`/activity/award/update/${ids}`, params);
}

/**
 * 删除规则
 */
export async function deleteAppAwardApi(data: { ids: number }) {
  return requestClient.delete('/activity/award/delete', { data });
}
