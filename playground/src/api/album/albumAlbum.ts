import type { BaseListApiParams } from '../typings';

import type { AlbumInfo } from '#/views/album/albumAlbum/typings';

import { requestClient } from '../request';

interface AlbumSoundListParams extends BaseListApiParams {
  album_id?: number;
}

interface AlbumListParams extends BaseListApiParams {
  platformType?: string;
}

interface DeleteAlbumParams {
  ids: number;
}

/**
 * 获取剧集列表
 */
export async function getAlbumListApi(params: AlbumListParams) {
  return requestClient.get<AlbumInfo[]>('/album/album/index', { params });
}

/**
 * 删除剧集
 */
export async function deleteAlbumApi(params: DeleteAlbumParams) {
  return requestClient.delete<string[]>(`/album/album/delete`, {
    params,
  });
}

/**
 * 获取音频
 */
export async function getSoundListApi(params: AlbumSoundListParams) {
  return requestClient.get('/album/audio/index', { params });
}

/**
 * 删除音频
 */
export async function deleteSoundApi(params: { ids: number }) {
  return requestClient.get('/v1/album/sort/list', { params });
}
