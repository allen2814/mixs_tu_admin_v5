import type { BaseListApiParams } from '../typings';

import type { AlbumCvInfo } from '#/views/album/albumCv/typings';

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
export async function createAlbumCvApi(params) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除Cv
 */
export async function deleteAlbumCvApi(params: { ids: number }) {
  return requestClient.delete('/album/cv/delete', { params });
}
