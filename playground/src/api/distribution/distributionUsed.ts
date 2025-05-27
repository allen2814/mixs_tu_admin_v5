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
