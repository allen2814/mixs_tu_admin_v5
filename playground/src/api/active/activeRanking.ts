import type { BaseListApiParams } from '../typings';

import type {
  AppointmentRankingActivityFormData,
  AppointmentRankingActivityInfo,
  AppointmentRankingSeriesFormData,
  AppointmentRankingSeriesInfo,
} from '#/views/active/activeRanking/typings';

import { requestClient } from '../request';

/**
 * 获取预约打榜活动列表
 */
export async function getActiveRankingListApi(
  params: BaseListApiParams & {
    schedule_time?: [string, string];
    status?: number | string;
    title?: string;
  },
) {
  return requestClient.get<AppointmentRankingActivityInfo[]>(
    '/activity/rank/index',
    {
      params,
    },
  );
}

/**
 * 创建预约打榜活动
 */
export async function createActiveRankingActivityApi(
  params: AppointmentRankingActivityFormData,
) {
  return requestClient.post(`/activity/rank/save`, params);
}

/**
 * 编辑预约打榜活动
 */
export async function updateActiveRankingActivityApi(
  params: AppointmentRankingActivityFormData,
  id: number,
) {
  return requestClient.put(`/activity/rank/update/${id}`, params);
}

/**
 * 删除预约打榜活动
 */
export async function deleteActiveRankingActivityApi(data: { ids: number }) {
  return requestClient.delete('/activity/rank/delete', { data });
}

/**
 * 获取预约打榜活动剧集列表
 */
export async function getActiveRankingSeriesListApi(
  params: BaseListApiParams & { schedule_ranking_id: number },
) {
  return requestClient.get<AppointmentRankingSeriesInfo[]>(
    `/activity/rank/album/index`,
    {
      params,
    },
  );
}

/**
 * 创建预约打榜活动剧集
 */
export async function createActiveRankingSeriesApi(
  params: AppointmentRankingSeriesFormData & {
    schedule_ranking_id?: number;
  },
) {
  return requestClient.post(`/activity/rank/album/save`, params);
}

/**
 * 编辑预约打榜活动剧集排序
 */
export async function updateActiveRankingSeriesApi(
  id: number,
  params: AppointmentRankingSeriesFormData,
) {
  return requestClient.put(`/activity/rank/album/update/${id}`, params);
}

/**
 * 删除预约打榜活动剧集
 */
export async function deleteActiveRankingSeriesApi(data: { ids: number }) {
  return requestClient.delete('/activity/rank/album/delete', { data });
}
