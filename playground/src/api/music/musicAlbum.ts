import type { BaseListApiParams } from '../typings';

import type { MusicAlbumFormData } from '#/views/music/musicAlbum/typings';

import { requestClient } from '../request';

/**
 * 获取音乐列表
 */
export async function getMusicAlbumListApi(params: BaseListApiParams) {
  // return requestClient.get<MusicMusicInfo[]>('/music/album/index', {
  return requestClient.get('/music/album/index', {
    params,
  });
}

/**
 * 创建音乐
 */
export async function createMusicAlbumApi(params: MusicAlbumFormData) {
  return requestClient.post(`/music/album/save`, params);
}

/**
 * 编辑音乐
 */
export async function updateMusicAlbumApi(
  params: MusicAlbumFormData,
  ids: number,
) {
  return requestClient.put(`/music/album/update/${ids}`, params);
}

/**
 * 删除音乐
 */
export async function deleteMusicAlbumApi(data: { ids: number }) {
  return requestClient.delete('/music/album/delete', { data });
}
