import type { BaseListApiParams } from '../typings';

import type { CommunityTopicComent } from '#/views/community/communityTopicComment/typings';

import { requestClient } from '../request';

/**
 * 获取话题评论列表
 */
export async function getCommunityTopicComentListApi(
  params: BaseListApiParams,
) {
  return requestClient.get<CommunityTopicComent[]>(
    '/social/topic/reply/index',
    {
      params,
    },
  );
}
/**
 * 恢复话题评论
 */

export async function restoreCommunityTopicComentApi(id: number) {
  return requestClient.put(`/social/topic/reply/recover/${id}`);
}
/**
 * 删除话题评论
 */
export async function deleteCommunityTopicComentApi(data: { ids: number }) {
  return requestClient.delete('/social/topic/reply/delete', { data });
}

/**
 * 一键删除话题评论
 */
export async function putAllDeleteCommunityTopicComentApi(data: any) {
  return requestClient.put('/social/topic/reply/batchDelete', data);
}
