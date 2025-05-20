import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

/**
 * 获取用户充值列表
 */
export function getRechargeListApi(params: BaseListApiParams) {
  return requestClient.get('/order/recharge/index', { params });
}
