import type { BaseListApiParams } from '../typings';

import type { AlbumCvH5Info } from '#/views/album/albumCvH5/typings';

import { requestClient } from '../request';

/**
 * 获取H5CV专场列表
 */
export async function getAlbumCvH5ListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumCvH5Info[]>('/album/cvShow/index', {
    params,
  });
}

/**
 * 创建H5CV专场
 */
export async function createAlbumCvH5Api(params: AlbumCvH5Info) {
  return requestClient.post('/album/cvShow/save', params);
}

/**
 * 编辑H5CV专场
 */
export async function updateAlbumCvH5Api(params: AlbumCvH5Info, id: number) {
  return requestClient.put(`/album/cvShow/update/${id}`, params);
}

/**
 * 删除H5CV专场
 */
export async function deleteAlbumCvH5Api(data: { ids: number }) {
  return requestClient.delete('/album/cvShow/delete', { data });
}
