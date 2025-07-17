import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

interface DistributionUsedDrawerListApiParams extends BaseListApiParams {
  spread_id: number;
  status: number;
}

/**
 * 获取达人推广-别名使用记录列表
 */
export async function getDistributionUsedListApi(params: BaseListApiParams) {
  return requestClient.get<any>('/distribution/spread/index', {
    params,
  });
}

/**
 * 获取达人推广-回填记录列表
 */
export async function getDistributionUsedDrawerListApi(
  params: DistributionUsedDrawerListApiParams,
) {
  return requestClient.get<any>('/distribution/spread/backfill', {
    params,
  });
}

/**
 * 更新达人推广-别名状态
 */
export async function updateDistributionUsedApi(data: any, id: number) {
  return requestClient.put<any>(`/distribution/spread/status/${id}`, data);
}
