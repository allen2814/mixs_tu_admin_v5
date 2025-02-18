import type { BaseListApiParams } from '../typings';

import type {
  AlbumCvtheaterFormData,
  AlbumCvtheaterInfo,
} from '#/views/album/albumCvtheater/typings';

import { requestClient } from '../request';

/**
 * 获取Cv剧场列表
 */
export async function getAlbumCvtheaterListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumCvtheaterInfo[]>('/featured/cv/index', {
    params,
  });
}

/**
 * 创建Cv剧场
 */
export async function createAlbumCvtheaterApi(params: AlbumCvtheaterFormData) {
  return requestClient.post('/featured/cv/save', params);
}

/**
 * 编辑Cv剧场
 */
export async function updateAlbumCvtheaterApi(
  params: AlbumCvtheaterFormData,
  id: number,
) {
  return requestClient.put(`/featured/cv/update/${id}`, params);
}

/**
 * 删除Cv剧场
 */
export async function deleteAlbumCvtheaterApi(params: { ids: number }) {
  return requestClient.delete('/featured/cv/delete', { params });
}
