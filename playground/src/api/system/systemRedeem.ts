import type { BaseListApiParams } from '../typings';

import type { SystemRedeemInfo } from '#/views/system/systemRedeem/typings';

import { requestClient } from '../request';

/**
 * 获取平台兑换码列表
 */
export async function getSystemRedeemListApi(params: BaseListApiParams) {
  return requestClient.get('/promotion/redeem/index', {
    params,
  });
}

/**
 * 删除平台兑换码
 */
export async function deleteSystemRedeemApi(data: { ids: number }) {
  return requestClient.delete('/system/redeem/delete', { data });
}

/**
 * 创建平台兑换码
 */
export async function createSystemRedeemApi(data: SystemRedeemInfo) {
  return requestClient.post('/promotion/redeem/save', data);
}

/**
 * 更新平台兑换码
 */
export async function updateSystemRedeemApi(
  data: SystemRedeemInfo,
  id: number,
) {
  return requestClient.put(`/promotion/redeem/update/${id}`, data);
}
