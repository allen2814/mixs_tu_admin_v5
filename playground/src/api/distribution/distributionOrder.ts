import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

interface DistributionOrderDrawerApiParams extends BaseListApiParams {
  income_date: string;
  user_id: string;
}

/**
 * 获取达人推广-达人收入列表
 */
export async function getDistributionOrderListApi(params: BaseListApiParams) {
  return requestClient.get<any>('/distribution/income/index', {
    params,
  });
}

/**
 * 获取达人推广-订单列表
 */
export async function getDistributionOrderDrawerApi(
  params: DistributionOrderDrawerApiParams,
) {
  return requestClient.get<any>('/distribution/order/index', { params });
}

/**
 * 创建订单
 */
export async function createDistributionOrderApi(params: any) {
  return requestClient.post<any>('/distribution/order/save', params);
}
