import type { BaseListApiParams } from '../typings';

import type { StorySortInfo } from '#/views/story/storySort/typings';

import { requestClient } from '../request';

interface StorySortTagListApiParams extends BaseListApiParams {
  id?: number;
}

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
  return requestClient.post('/social/sort/save', params);
}

/**
 * 删除分类
 */
export async function deleteStorySortApi(data: { ids: number }) {
  return requestClient.delete('/social/sort/delete', { data });
}

/**
 * 编辑分类
 */
export async function updateStorySortApi(params: StorySortInfo, id: number) {
  return requestClient.put(`/social/sort/update/${id}`, params);
}

/**
 * 获取标签管理列表
 */
export async function getStorySortTagListApi(
  params: StorySortTagListApiParams,
) {
  const { id, ...rest } = params;
  return requestClient.get(`/social/story/tag/index/${id}`, { params: rest });
}

/**
 * 创建标签
 */
export async function createStorySortTagApi(params: StorySortInfo) {
  return requestClient.post(`/social/story/tag/save`, params);
}

/**
 * 删除标签
 */
export async function deleteStorySortTagApi(data: { ids: number }) {
  return requestClient.delete('/social/story/tag/delete', { data });
}
