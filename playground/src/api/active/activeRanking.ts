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
export async function getAppointmentRankingActivityListApi(
  params: BaseListApiParams & {
    appointment_time?: [string, string];
    status?: string;
    title?: string;
  },
) {
  return requestClient.get<AppointmentRankingActivityInfo[]>(
    '/activity/ranking/index',
    {
      params,
    },
  );
}

/**
 * 创建预约打榜活动
 */
export async function createAppointmentRankingActivityApi(
  params: AppointmentRankingActivityFormData,
) {
  return requestClient.post(`/activity/ranking/save`, params);
}

/**
 * 编辑预约打榜活动
 */
export async function updateAppointmentRankingActivityApi(
  params: AppointmentRankingActivityFormData,
  id: number,
) {
  return requestClient.put(`/activity/ranking/update/${id}`, params);
}

/**
 * 删除预约打榜活动
 */
export async function deleteAppointmentRankingActivityApi(data: {
  ids: number;
}) {
  return requestClient.delete('/activity/ranking/delete', { data });
}

/**
 * 获取预约打榜活动剧集列表
 */
export async function getAppointmentRankingSeriesListApi(
  params: BaseListApiParams & { ranking_id: number },
) {
  return requestClient.get<AppointmentRankingSeriesInfo[]>(
    `/activity/ranking/series/index`,
    {
      params,
    },
  );
}

/**
 * 创建预约打榜活动剧集
 */
export async function createAppointmentRankingSeriesApi(
  params: AppointmentRankingSeriesFormData & {
    id?: number;
    ranking_id: number;
  },
) {
  return requestClient.post(`/activity/ranking/series/save`, params);
}

/**
 * 编辑预约打榜活动剧集排序
 */
export async function updateAppointmentRankingSeriesSortApi(
  id: number,
  params: { cv_intro: string; series_intro: string; sort_order: number },
) {
  return requestClient.put(`/activity/ranking/series/update/${id}`, params);
}

/**
 * 删除预约打榜活动剧集
 */
export async function deleteAppointmentRankingSeriesApi(data: { ids: number }) {
  return requestClient.delete('/activity/ranking/series/delete', { data });
}
