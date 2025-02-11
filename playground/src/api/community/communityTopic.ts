import type { BaseListApiParams } from '../typings';

import type { CommunityTopic } from '#/views/community/communityTopic/typings';

import { requestClient } from '../request';

/**
 * 获取话题列表
 */
export async function getCommunityTopicListApi(params: BaseListApiParams) {
  return requestClient.get<CommunityTopic[]>('/social/topic/index', { params });
}
/**
 * 删除话题
 */
export async function deleteCommunityTopicApi(params: { ids: number }) {
  return requestClient.delete('/social/topic/delete', { params });
}
