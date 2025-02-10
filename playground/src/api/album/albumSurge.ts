import type { BaseListApiParams } from '../typings';

import type {
  AlbumSurgeFormData,
  AlbumSurgeInfo,
} from '#/views/album/albumSurge/typings';

import { requestClient } from '../request';

interface AlbumSurgeListParams extends BaseListApiParams {
  album_id?: number;
}

interface DeleteAlbumSurgeParams {
  ids: number;
}

/**
 * 获取飙升榜列表
 */
export async function getAlbumSurgeListApi(params: AlbumSurgeListParams) {
  return requestClient.get<AlbumSurgeInfo[]>('/rank/surge/index', { params });
}
/**
 * 创建飙升榜
 */
export async function createAlbumSurgeApi(params: AlbumSurgeFormData) {
  return requestClient.post<[]>('/rank/surge/save', params);
}

/**
 * 编辑飙升榜
 */
export async function updateAlbumSurgeApi(
  params: AlbumSurgeFormData,
  ids: number,
) {
  return requestClient.put<any>(`/rank/surge/update/${ids}`, params);
}

/**
 * 删除飙升榜
 */
export async function deleteAlbumSurgeApi(params: DeleteAlbumSurgeParams) {
  return requestClient.delete<string[]>(`/rank/surge/delete`, {
    params,
  });
}
