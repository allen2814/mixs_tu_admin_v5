import type { BaseListApiParams } from '../typings';

import type { DistributionWithdrawInfo } from '#/views/distribution/distributionWithdraw/typings';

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

/**
 * 达人推广-达人提现打款
 */
export async function updateDistributionWithdrawApi(
  data: DistributionWithdrawInfo,
  id: string,
) {
  return requestClient.put<any>(`/distribution/withdrawal/update/${id}`, data);
}

/**
 * 下载电子回单
 */
export function downloadDistributionWithdrawApi(apply_id: string) {
  return requestClient.get<any>(
    `/distribution/withdrawal/ereceipt/${apply_id}`,
  );
}
