import type { BaseListApiParams } from '../typings';

import type {
  DistributionActivationFormData,
  DistributionActivationInfo,
} from '#/views/distribution/distributionActivation/typings';

import { requestClient } from '../request';

/**
 * 获取激活码列表
 */
export async function getDistributionActivationListApi(
  params: BaseListApiParams,
) {
  return requestClient.get<DistributionActivationInfo[]>(
    '/distribution/code/ai',
    {
      params,
    },
  );
}

/**
 * 创建激活码
 */
export async function createDistributionActivationApi(
  params: DistributionActivationFormData,
) {
  return requestClient.post(`/distribution/code/add`, params);
}
