import type { BaseListApiParams } from '../typings';

import type {
  AlbumGroupFormData,
  AlbumGroupInfo,
} from '#/views/album/albumGroup/typings';

import { requestClient } from '../request';

/**
 * 获取团体列表
 */
export async function getAlbumGroupListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumGroupInfo[]>('/album/group/index', {
    params,
  });
}

/**
 * 创建团体
 */
export async function createAlbumGroupApi(params: AlbumGroupFormData) {
  return requestClient.post('/album/group/save', params);
}

/**
 * 编辑团体
 */
export async function updateAlbumGroupApi(
  params: AlbumGroupFormData,
  id: number,
) {
  return requestClient.put(`/album/group/update/${id}`, params);
}

/**
 * 删除团体
 */
export async function deleteAlbumGroupApi(params: { ids: number }) {
  return requestClient.delete('/album/comment/delete', { params });
}
