import type { BaseListApiParams } from '../typings';

import type { HeatDetailRow } from '#/views/common/heatDetail/typings';

import { requestClient } from '../request';

/** 漫剧热度明细列表接口单行（/behavior/anime/heat_detail/list） */
export interface ComedyHeatDetailApiItem {
  anime?: Record<string, any>;
  anime_id: number;
  created_at?: string;
  date?: string;
  days?: number;
  decay_coefficient?: number;
  heat: number;
  id: number;
  initial_value?: number;
  minimum_value?: number;
  total_click?: number;
  total_comment?: number;
  total_reward?: number;
  type?: number;
  updated_at?: string;
}

function normalizeComedyHeatListItem(
  item: ComedyHeatDetailApiItem | Record<string, any>,
): HeatDetailRow {
  const row = item as Record<string, any>;
  const anime = row.anime ?? {};
  return {
    ...row,
    day_click_sum: String(row.day_click_sum ?? 0),
    heat_value: row.heat ?? row.heat_value,
    month_click_sum: String(row.month_click_sum ?? 0),
    name: anime.name ?? row.name,
    series_type: anime.series_type ?? row.series_type,
    /** 与广播剧热度表列字段对齐（接口无日/周/月播放时占位 0） */
    total_click_sum: String(row.total_click_sum ?? row.total_click ?? 0),
    type: row.type ?? 2,
    week_click_sum: String(row.week_click_sum ?? 0),
  };
}

function mapComedyHeatListResponse(data: any): any {
  if (Array.isArray(data)) {
    return data.map((item: Record<string, any>) =>
      normalizeComedyHeatListItem(item),
    );
  }
  if (data?.items && Array.isArray(data.items)) {
    return {
      ...data,
      items: data.items.map((item: Record<string, any>) =>
        normalizeComedyHeatListItem(item),
      ),
    };
  }
  if (data?.list && Array.isArray(data.list)) {
    return {
      ...data,
      pageInfo: data.pageInfo ?? { total: data.total },
      items: data.list.map((item: Record<string, any>) =>
        normalizeComedyHeatListItem(item),
      ),
    };
  }
  return data;
}

/**
 * 漫剧热度明细列表
 */
export async function getComedyHeatListApi(
  params: BaseListApiParams & { is_commercial?: string },
) {
  const raw = await requestClient.get<any>('/behavior/anime/heat_detail/list', {
    params,
  });
  return mapComedyHeatListResponse(raw);
}

/**
 * 漫剧热度值详情（编辑弹窗内合并表单）
 */
export async function getComedyHeatRankDetailApi(anime_id: number) {
  return requestClient.get<HeatDetailRow>(
    `/behavior/anime/rank/detail/${anime_id}`,
  );
}

/**
 * 编辑漫剧热度值（路径参数为 anime_id）
 */
export async function updateComedyHeatApi(
  params: HeatDetailRow,
  anime_id: number,
) {
  return requestClient.put(`/behavior/anime/rank/update/${anime_id}`, params);
}

/**
 * 漫剧热度折线图（params：anime_id、num）
 */
export function getComedyHeatChartApi(params: {
  anime_id: number;
  num: string;
}) {
  return requestClient.get('/behavior/anime/rank/echarts', {
    params,
  });
}
