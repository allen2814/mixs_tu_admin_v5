import type { BaseListApiParams } from '../typings';

import type { CopyrightInfo } from '#/views/copyright/components/typings';

import { requestClient } from '../request';

interface CopyrightListParams extends BaseListApiParams {
  show_type: number | string;
}

/**
 * 获取版权列表
 */
export async function getCopyrightListApi(
  params: CopyrightListParams,
  path: string,
) {
  return requestClient.get<CopyrightInfo[]>(path, { params });
}
/**
 * 编辑版权
 */
// export async function deleteCommunityTopicApi(params: { ids: number }) {
//   return requestClient.delete('/social/topic/delete', { params });
// }
