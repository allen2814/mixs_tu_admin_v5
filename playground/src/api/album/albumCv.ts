import type { BaseListApiParams } from '../typings';

import type {
  AlbumCvFormData,
  AlbumCvInfo,
} from '#/views/album/albumCv/typings';

import { requestClient } from '../request';

/**
 * 获取Cv列表
 */
export async function getAlbumCvListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumCvInfo[]>('/album/cv/index', {
    params,
  });
}

/**
 * 创建Cv
 */
export async function createAlbumCvApi(params: AlbumCvFormData) {
  return requestClient.post('/album/cv/save', params);
}

/**
 * 编辑Cv
 */
export async function updateAlbumCvApi(params: AlbumCvFormData, id: number) {
  return requestClient.put(`/album/cv/update/${id}`, params);
}

/**
 * 删除Cv
 */
export async function deleteAlbumCvApi(params: { ids: number }) {
  return requestClient.delete('/album/cv/delete', { params });
}
