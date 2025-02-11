import type { BaseListApiParams } from '../typings';

import type { AlbumSortInfo } from '#/views/album/albumSort/typings';

import { requestClient } from '../request';

/**
 * 获取话题列表
 */
export async function getCommunityTopicListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumSortInfo[]>('/social/topic/index', { params });
}
/**
 * 删除话题
 */
export async function deleteCommunityTopiApi(params: { ids: number }) {
  return requestClient.delete('/social/topic/delete', { params });
}
