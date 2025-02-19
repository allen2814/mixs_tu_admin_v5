import type { BaseListApiParams } from '../typings';

import type {
  MusicRecFormData,
  MusicRecInfo,
} from '#/views/music/musicRec/typings';

import { requestClient } from '../request';

/**
 * 获取音乐推荐位列表
 */
export async function getMusicRecListApi(params: BaseListApiParams) {
  return requestClient.get<MusicRecInfo[]>('/music/rec/index', {
    params,
  });
}

/**
 * 创建音乐推荐位
 */
export async function createMusicRecApi(params: MusicRecFormData) {
  return requestClient.post(`/music/rec/save`, params);
}

/**
 * 编辑音乐推荐位
 */
export async function updateMusicRecApi(params: MusicRecFormData, ids: number) {
  return requestClient.put(`/music/rec/update/${ids}`, params);
}

/**
 * 删除音乐
 */
export async function deleteMusicRecApi(data: { ids: number }) {
  return requestClient.delete('/music/rec/delete', { data });
}

/**
 * 获取音乐推荐位分类列表
 */
export async function getMusicRecCategoryListApi() {
  return requestClient.get('/music/rec/category');
}
