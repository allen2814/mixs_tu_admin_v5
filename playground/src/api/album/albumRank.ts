import type { BaseListApiParams } from '../typings';

import type { UnifiedSearchHotInfo } from '#/views/album/albumRank/typings';

import { requestClient } from '../request';

/**
 * 获取热搜榜
 */
export async function getAlbumRankListApi(
  params: BaseListApiParams,
  path: string,
) {
  return requestClient.get<any>(path, {
    params,
  });
}

/**
 * 创建热搜榜
 */
export async function createAlbumRankApi(
  params: UnifiedSearchHotInfo,
  path: string,
) {
  return requestClient.post(path, params);
}

/**
 * 编辑热搜榜
 */
export async function updateAlbumRankApi(
  params: UnifiedSearchHotInfo,
  id: number,
  path: string,
) {
  return requestClient.put(`${path}/${id}`, params);
}

/**
 * 删除热搜榜
 */
export async function deleteAlbumRankApi(ids: number, path: string) {
  return requestClient.delete(`${path}`, { data: { ids } });
}
