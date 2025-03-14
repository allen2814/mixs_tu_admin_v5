import type { BaseListApiParams } from '../typings';

import type { StoryCommentInfo } from '#/views/story/storyComment/typings';

import { requestClient } from '../request';

interface StoryCommentListParams extends BaseListApiParams {
  show_user: boolean;
}

/**
 * 获取评论列表
 */
export async function getStoryCommentListApi(params: StoryCommentListParams) {
  return requestClient.get<{ items: StoryCommentInfo }[]>(
    '/social/story/comment/index',
    {
      params,
    },
  );
}

/**
 * 创建评论
 */
export async function createStoryCommentApi(params: StoryCommentInfo) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除评论
 */
export async function deleteStoryCommentApi(data: { ids: number }) {
  return requestClient.delete('/album/comment/delete', { data });
}
