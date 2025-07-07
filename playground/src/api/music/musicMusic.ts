import type { BaseListApiParams } from '../typings';

import type {
  MusicMusicFormData,
  MusicMusicInfo,
} from '#/views/music/musicMusic/typings';

import { requestClient } from '../request';

/**
 * 获取音乐列表
 */
export async function getMusicMusicListApi(params: BaseListApiParams) {
  return requestClient.get<MusicMusicInfo[]>('/music/audio/info/index', {
    params,
  });
}

/**
 * 创建音乐
 */
export async function createMusicMusicApi(params: MusicMusicFormData) {
  return requestClient.post(`/music/audio/info/save`, params);
}

/**
 * 编辑音乐
 */
export async function updateMusicMusicApi(
  params: MusicMusicFormData,
  ids: number,
) {
  return requestClient.put(`/music/audio/info/update/${ids}`, params);
}

/**
 * 删除音乐
 */
export async function deleteMusicMusicApi(data: { ids: number }) {
  return requestClient.delete('/music/audio/info/delete', { data });
}

/**
 * 获取歌手列表
 */
export async function getMusicSingerListApi() {
  return requestClient.get<MusicMusicInfo[]>('/music/singer/index');
}
