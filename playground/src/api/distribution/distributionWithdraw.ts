import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

/**
 * 获取达人推广-达人提现列表
 */
export async function getDistributionWithdrawListApi(
  params: BaseListApiParams,
) {
  return requestClient.get<any>('/distribution/withdrawal/index', {
    params,
  });
}
