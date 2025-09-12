import type { BaseListApiParams } from '../typings';

import type { AlbumLimittheaterInfo } from '#/views/album/albumLimittheater/typings';

import { requestClient } from '../request';

/**
 * 获取限时剧场列表
 */
export async function getAlbumLimittheaterListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumLimittheaterInfo[]>(
    '/featured/album/free/index',
    {
      params,
    },
  );
}

/**
 * 创建限时剧场
 */
export async function createAlbumLimittheaterApi(
  params: AlbumLimittheaterInfo,
) {
  return requestClient.post('/featured/album/free/save', params);
}

/**
 * 编辑限时剧场
 */
export async function updateAlbumLimittheaterApi(
  params: AlbumLimittheaterInfo,
  id: number,
) {
  return requestClient.put(`/featured/album/free/update/${id}`, params);
}

/**
 * 删除限时剧场
 */
export async function deleteAlbumLimittheaterApi(data: { ids: number }) {
  return requestClient.delete('/featured/album/free/delete', { data });
}
