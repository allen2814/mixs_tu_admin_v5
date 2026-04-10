import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

export interface ComedyAnimeListParams extends BaseListApiParams {
  anime_status?: number;
  anime_type?: number;
  id?: number | string;
  name?: string;
  serial_status?: number;
  series_type?: number;
  source?: number | string;
  spread_status?: number;
}

export interface ComedyAnimeFormBody {
  anime_status: number;
  anime_type: number;
  background_id: number;
  cover: string;
  cover_color: string;
  desc: string;
  name: string;
  parent_anime_id?: number | undefined;
  publish_time?: string;
  serial_status: number;
  series_name?: string;
  series_type: number;
  setting_id: number;
  source: number;
  spread_status: number;
  theme_id: number;
  user_id: number;
}

export interface ComedyAnimeUpdateBody extends ComedyAnimeFormBody {
  id: number;
}

/**
 * 漫剧列表
 */
export async function getComedyAnimeListApi(params: ComedyAnimeListParams) {
  return requestClient.get<{
    items?: any[];
    list?: any[];
    pageInfo?: { total?: number };
    total?: number;
  }>('/behavior/anime/list', { params });
}

/**
 * 创建漫剧
 */
export async function createComedyAnimeApi(params: ComedyAnimeFormBody) {
  return requestClient.post('/behavior/anime/create', params);
}

/**
 * 编辑漫剧
 */
export async function updateComedyAnimeApi(params: ComedyAnimeUpdateBody) {
  return requestClient.put('/behavior/anime/update', params);
}

/**
 * 删除漫剧
 */
export async function deleteComedyAnimeApi(data: { ids: string }) {
  return requestClient.delete('/behavior/anime/delete', { data });
}

/**
 * 漫剧推广网盘详情
 */
export function getAnimePromotionDetailApi(anime_id: number) {
  return requestClient.get(`/behavior/anime/promotion/detail/${anime_id}`);
}

/**
 * 更新漫剧推广网盘
 */
export function updateAnimePromotionApi(params: {
  anime_id: number;
  content: string;
  items: Array<{ code: string; key: number; url: string }>;
}) {
  return requestClient.post('/behavior/anime/promotion/update', params);
}
