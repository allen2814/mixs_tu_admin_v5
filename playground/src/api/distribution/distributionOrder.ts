import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

/**
 * 获取达人推广-达人收入列表
 */
export async function getDistributionOrderListApi(params: BaseListApiParams) {
  return requestClient.get<any>('/distribution/income/index', {
    params,
  });
}
