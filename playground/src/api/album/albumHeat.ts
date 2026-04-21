import type { BaseListApiParams } from '../typings';

import type { HeatDetailRow } from '#/views/common/heatDetail/typings';

import { requestClient } from '../request';

/**
 * 获取剧集热度值列表
 */
export async function getAlbumHeatListApi(params: BaseListApiParams) {
  return requestClient.get<HeatDetailRow[]>('/rank/album/index', {
    params,
  });
}

/**
 * 编辑剧集热度值
 */
export async function updateAlbumHeatApi(params: HeatDetailRow, id: number) {
  return requestClient.put(`/rank/album/update/${id}`, params);
}

/**
 * 剧集播放排行-热度值编辑折线图
 */
export function getAlbumHeatChartApi(params: {
  album_id: number;
  num: string;
}) {
  return requestClient.get('/rank/album/echarts', {
    params,
  });
}
