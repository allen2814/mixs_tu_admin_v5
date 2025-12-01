import type { BaseListApiParams } from '../typings';

import type {
  ActiveRankingFormData,
  ActiveRankingInfo,
  ActiveRankingSeriesFormData,
  ActiveRankingSeriesInfo,
} from '#/views/active/activeRanking/typings';

import { requestClient } from '../request';

/**
 * 获取预约打榜活动列表
 */
export async function getActiveRankingListApi(
  params: BaseListApiParams & {
    appointment_time?: [string, string];
    status?: string;
    title?: string;
  },
) {
  return requestClient.get<ActiveRankingInfo[]>('/activity/ranking/index', {
    params,
  });
}

/**
 * 创建预约打榜活动
 */
export async function createActiveRankingApi(params: ActiveRankingFormData) {
  return requestClient.post(`/activity/ranking/save`, params);
}

/**
 * 编辑预约打榜活动
 */
export async function updateActiveRankingApi(
  params: ActiveRankingFormData,
  id: number,
) {
  return requestClient.put(`/activity/ranking/update/${id}`, params);
}

/**
 * 删除预约打榜活动
 */
export async function deleteActiveRankingApi(data: { ids: number }) {
  return requestClient.delete('/activity/ranking/delete', { data });
}

/**
 * 获取预约打榜活动剧集列表
 */
export async function getActiveRankingSeriesListApi(
  params: BaseListApiParams & { ranking_id: number },
) {
  return requestClient.get<ActiveRankingSeriesInfo[]>(
    `/activity/ranking/series/index`,
    {
      params,
    },
  );
}

/**
 * 创建预约打榜活动剧集
 */
export async function createActiveRankingSeriesApi(
  params: ActiveRankingSeriesFormData & {
    id?: number;
    ranking_id: number;
  },
) {
  return requestClient.post(`/activity/ranking/series/save`, params);
}

/**
 * 编辑预约打榜活动剧集排序
 */
export async function updateActiveRankingSeriesSortApi(
  id: number,
  params: { cv_intro: string; series_intro: string; sort_order: number },
) {
  return requestClient.put(`/activity/ranking/series/update/${id}`, params);
}

/**
 * 删除预约打榜活动剧集
 */
export async function deleteActiveRankingSeriesApi(data: { ids: number }) {
  return requestClient.delete('/activity/ranking/series/delete', { data });
}
