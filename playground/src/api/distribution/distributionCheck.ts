import type { BaseListApiParams } from '../typings';

import type { DistributionCheckInfo } from '#/views/distribution/distributionCheck/typings';

import { requestClient } from '../request';

/**
 * 获取达人推广-达人对账审核列表
 */
export async function getDistributionCheckListApi(params: BaseListApiParams) {
  return requestClient.get<any>('/distribution/withdrawal/check/list', {
    params,
  });
}

/**
 * 更新达人推广-达人对账审核
 */
export async function updateDistributionCheckApi(
  data: DistributionCheckInfo,
  id: number,
) {
  return requestClient.put<any>(`/distribution/withdrawal/check/${id}`, data);
}
