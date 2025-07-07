import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

/**
 * 获取包月扣费列表
 */
export async function getAppPaymentListApi(params: BaseListApiParams) {
  return requestClient.get<any>('/user/month/day', { params });
}

/**
 * 获取包月扣费图表
 */
export async function getAppPaymentChartApi() {
  return requestClient.get<any>('/user/month/total');
}
