import type { BaseListApiParams } from '../typings';

import type {
  getStorySourceListParams,
  StoryInfo,
} from '#/views/story/storyStory/typings';

import { requestClient } from '../request';

interface DeleteStoryParams {
  ids: number;
}

/**
 * 获取文章列表
 */
export async function getStoryListApi(params: BaseListApiParams) {
  return requestClient.get<StoryInfo[]>('/social/story/index', { params });
}

/**
 * 获取来源文章列表
 */
export async function getStorySourceListApi(params: { keyword: string }) {
  return requestClient.get<getStorySourceListParams[]>(
    '/copyright/story/source',
    { params },
  );
}
/**
 * 创建文章
 */
export async function createStoryApi(params: StoryInfo) {
  return requestClient.post('/social/story/save', params);
}

/**
 * 编辑文章
 */
export async function updateStoryApi(params: StoryInfo, id: number) {
  return requestClient.put(`/social/story/update/${id}`, params);
}

/**
 * 删除文章
 */
export async function deleteStoryApi(data: DeleteStoryParams) {
  return requestClient.delete<string[]>(`/social/story/delete`, {
    data,
  });
}

/**
 * 小说审核
 */
export async function updateStoryReviewApi(
  params: StoryInfo,
  ids: number,
  path: string,
) {
  return requestClient.put<any>(`${path}/${ids}`, params);
}
