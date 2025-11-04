import { requestClient } from '../request';

interface DetailParams {
  id?: number | string;
}

/**
 * 获取详情
 */
export async function getAppCommonDetailApi(params: DetailParams) {
  return requestClient.get('/app/common/detail', {
    params,
  });
}

interface UpdateParams {
  [key: string]: any;
  uids?: string;
}

/**
 * 更新
 */
export async function updateAppCommonApi(params: UpdateParams) {
  return requestClient.put('/app/common/update', params);
}
