import type { SortInfo } from '#/views/album/albumSort/typings';

import { requestClient } from '../request';

interface AlbumListParams {
  page?: number;
  pageSize?: number;
}

/**
 * 获取分类列表
 */
export async function getSortListApi(params: AlbumListParams) {
  return requestClient.get<SortInfo[]>('/album/sort/index', { params });
}

/**
 * 创建分类
 */
export async function createSortApi(params: SortInfo) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除分类
 */
export async function deleteSortApi(params: { id: number }) {
  return requestClient.delete('/album/sort/delete', { params });
}

/**
 * 编辑分类
 */
export async function updateSortApi(params: SortInfo, id: number) {
  return requestClient.put(`/album/sort/update/${id}`, { params });
}
