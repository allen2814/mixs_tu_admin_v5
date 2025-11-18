import type { BaseListApiParams } from '../typings';

import type {
  DistributionCodeFormData,
  DistributionCodeInfo,
} from '#/views/distribution/distributionCode/typings';

import { requestClient } from '../request';

/**
 * 获取分销码列表
 */
export async function getDistributionCodeListApi(params: BaseListApiParams) {
  return requestClient.get<DistributionCodeInfo[]>('/distribution/code/index', {
    params,
  });
}

/**
 * 创建分销码
 */
export async function createDistributionCodeApi(
  params: DistributionCodeFormData,
) {
  return requestClient.post(`/distribution/code/save`, params);
}

/**
 * 编辑分销码
 */
export async function updateDistributionCodeApi(
  params: DistributionCodeFormData & { id: number },
) {
  return requestClient.put(`/distribution/code/update`, params);
}

/**
 * 删除分销码
 */
export async function deleteDistributionCodeApi(data: { ids: number }) {
  return requestClient.delete('/distribution/code/delete', { data });
}
