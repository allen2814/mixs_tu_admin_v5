import type { BaseListApiParams } from '../typings';

import type { StoryHeatInfo } from '#/views/story/storyHeat/typings';

import { requestClient } from '../request';

/**
 * 获取小说热度值列表
 */
export async function getStoryHeatListApi(params: BaseListApiParams) {
  return requestClient.get<StoryHeatInfo[]>('/rank/story/index', {
    params,
  });
}

/**
 * 编辑小说热度值
 */
export async function updateStoryHeatApi(params: StoryHeatInfo, id: number) {
  return requestClient.put(`/rank/story/update/${id}`, params);
}

/**
 * 小说播放排行-热度值编辑折线图
 */
export function getStoryHeatChartApi(params: {
  num: string;
  story_id: number;
}) {
  return requestClient.get('/rank/story/echarts', {
    params,
  });
}
