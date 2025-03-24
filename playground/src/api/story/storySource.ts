import type { BaseListApiParams } from '../typings';

import type { StorySourceInfo } from '#/views/story/storySource/typings';

import { requestClient } from '../request';

/**
 * 获取来源列表
 */
export async function getStorySourceListApi(params: BaseListApiParams) {
  return requestClient.get<StorySourceInfo[]>('/novel/source/index', {
    params,
  });
}

/**
 * 创建来源
 */
export async function createStorySourceApi(params: StorySourceInfo) {
  return requestClient.post('/novel/source/save', params);
}

/**
 * 删除分类
 */
export async function deleteStorySourceApi(data: { ids: number }) {
  return requestClient.delete('/novel/source/delete', { data });
}

/**
 * 编辑分类
 */
export async function updateStorySourceApi(
  params: StorySourceInfo,
  id: number,
) {
  return requestClient.put(`/novel/source/update/${id}`, params);
}
