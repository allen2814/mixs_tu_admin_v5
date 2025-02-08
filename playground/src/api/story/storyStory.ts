import type { BaseListApiParams } from '../typings';

import type { StoryInfo } from '#/views/story/storyStory/typings';

import { requestClient } from '../request';

interface DeleteAlbumParams {
  ids: number;
}

/**
 * 获取文章列表
 */
export async function getStoryListApi(params: BaseListApiParams) {
  return requestClient.get<StoryInfo[]>('/social/story/index', { params });
}

/**
 * 删除文章
 */
export async function deleteStoryApi(params: DeleteAlbumParams) {
  return requestClient.delete<string[]>(`/social/story/delete`, {
    params,
  });
}
