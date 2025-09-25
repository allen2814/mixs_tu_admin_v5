import type { BaseListApiParams } from '../typings';

import type { CommunityTopicInfo } from '#/views/community/communityTopiclist/typings';

import { requestClient } from '../request';

/**
 * 获取话题列表
 */
export async function getCommunityTopiclistListApi(params: BaseListApiParams) {
  return requestClient.get<CommunityTopicInfo[]>('/social/tag/index', {
    params,
  });
}

/**
 * 创建话题
 */
export async function createCommunityTopiclistApi(params: CommunityTopicInfo) {
  return requestClient.post(`/social/tag/save`, params);
}

/**
 * 编辑话题
 */
export async function updateCommunityTopiclistApi(
  params: CommunityTopicInfo,
  ids: number,
) {
  return requestClient.put(`/social/tag/update/${ids}`, params);
}

/**
 * 删除话题
 */
export async function deleteCommunityTopiclistApi(data: { ids: number }) {
  return requestClient.delete('/social/tag/delete', { data });
}
