import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

/**
 * 获取达人推广-别名使用记录列表
 */
export async function getDistributionUsedListApi(params: BaseListApiParams) {
  return requestClient.get<any>('/distribution/spread/index', {
    params,
  });
}
