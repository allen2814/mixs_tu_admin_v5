import type { BaseListApiParams } from '../typings';

import type { UnifiedSearchHotInfo } from '#/views/album/albumRank/typings';

import { requestClient } from '../request';

/**
 * 获取小说热搜榜
 */
export async function getStoryRankListApi(
  params: BaseListApiParams,
  path: string,
) {
  return requestClient.get<any>(path, {
    params,
  });
}

/**
 * 创建小说热搜榜
 */
export async function createStoryRankApi(
  params: UnifiedSearchHotInfo,
  path: string,
) {
  return requestClient.post(path, params);
}

/**
 * 编辑小说热搜榜
 */
export async function updateStoryRankApi(
  params: UnifiedSearchHotInfo,
  id: number,
  path: string,
) {
  return requestClient.put(`${path}/${id}`, params);
}

/**
 * 删除小说热搜榜
 */
export async function deleteStoryRankApi(ids: number, path: string) {
  return requestClient.delete(`${path}`, { data: { ids } });
}
