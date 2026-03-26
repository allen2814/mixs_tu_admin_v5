import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

export interface ComedyCategoryListParams extends BaseListApiParams {
  /** 1=主题分类；2=设定分类；3=背景分类 */
  category_id?: number;
  id?: number | string;
  name?: string;
}

export interface ComedyCategoryCreateBody {
  category_id: number;
  name: string;
}

export interface ComedyCategoryUpdateBody extends ComedyCategoryCreateBody {
  id: number;
}

export interface ComedyCategoryDeleteBody {
  category_id: number;
  ids: number | number[] | string;
}

/**
 * 漫剧分类列表
 */
export async function getComedyCategoryListApi(
  params: ComedyCategoryListParams,
) {
  return requestClient.get<{
    items?: any[];
    list?: any[];
    pageInfo?: { total?: number };
    total?: number;
  }>('/behavior/anime/category/list', { params });
}

/**
 * 新增漫剧分类
 */
export async function createComedyCategoryApi(
  params: ComedyCategoryCreateBody,
) {
  return requestClient.post('/behavior/anime/category/create', params);
}

/**
 * 编辑漫剧分类
 */
export async function updateComedyCategoryApi(
  params: ComedyCategoryUpdateBody,
) {
  return requestClient.put('/behavior/anime/category/update', params);
}

/**
 * 删除漫剧分类（body：ids、category_id）
 */
export async function deleteComedyCategoryApi(data: ComedyCategoryDeleteBody) {
  return requestClient.delete('/behavior/anime/category/delete', { data });
}
