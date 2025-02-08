import type { BaseListApiParams } from '../typings';

import type { StorySortInfo } from '#/views/story/storySort/typings';

import { requestClient } from '../request';

/**
 * 获取分类列表
 */
export async function getStorySortListApi(params: BaseListApiParams) {
  return requestClient.get<StorySortInfo[]>('/social/sort/index', { params });
}

/**
 * 创建分类
 */
export async function createStorySortApi(params: StorySortInfo) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除分类
 */
export async function deleteStorySortApi(params: { ids: number }) {
  return requestClient.delete('/social/sort/delete', { params });
}

/**
 * 编辑分类
 */
export async function updateStorySortApi(params: StorySortInfo, id: number) {
  return requestClient.put(`/album/sort/update/${id}`, { params });
}
