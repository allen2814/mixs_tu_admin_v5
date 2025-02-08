import type { BaseListApiParams } from '../typings';

import type { AlbumSortInfo } from '#/views/album/albumSort/typings';

import { requestClient } from '../request';

/**
 * 获取分类列表
 */
export async function getAlbumSortListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumSortInfo[]>('/album/sort/index', { params });
}

/**
 * 创建分类
 */
export async function createAlbumSortApi(params: AlbumSortInfo) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除分类
 */
export async function deleteAlbumSortApi(params: { ids: number }) {
  return requestClient.delete('/album/sort/delete', { params });
}

/**
 * 编辑分类
 */
export async function updateAlbumSortApi(params: AlbumSortInfo, id: number) {
  return requestClient.put(`/album/sort/update/${id}`, { params });
}
