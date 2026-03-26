import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

export interface ComedyEpisodeListParams extends BaseListApiParams {
  anime_id: number;
}

export interface ComedyEpisodeCreateBody {
  anime_id: number;
  duration: number;
  file_size: number;
  files: string;
  pay_type: number;
  publish_time?: string;
  status: number;
  title: string;
}

export interface ComedyEpisodeUpdateBody extends ComedyEpisodeCreateBody {
  id: number;
}

/**
 * 选集列表（需携带 anime_id）
 */
export async function getComedyEpisodeListApi(params: ComedyEpisodeListParams) {
  return requestClient.get<{
    items?: any[];
    list?: any[];
    pageInfo?: { total?: number };
    total?: number;
  }>('/behavior/episode/list', { params });
}

/**
 * 创建选集
 */
export async function createComedyEpisodeApi(params: ComedyEpisodeCreateBody) {
  return requestClient.post('/behavior/episode/create', params);
}

/**
 * 编辑选集（body 含 id）
 */
export async function updateComedyEpisodeApi(params: ComedyEpisodeUpdateBody) {
  return requestClient.put('/behavior/episode/update', params);
}

/**
 * 删除选集
 */
export async function deleteComedyEpisodeApi(data: { ids: string }) {
  return requestClient.delete('/behavior/episode/delete', { data });
}
