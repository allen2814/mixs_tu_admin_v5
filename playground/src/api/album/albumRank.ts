import type { BaseListApiParams } from '../typings';

import type { AlbumCommentInfo } from '#/views/album/albumComment/typings';

import { requestClient } from '../request';

interface AlbumCommentListParams extends BaseListApiParams {
  show_user: boolean;
}

/**
 * 获取评论列表
 */
export async function getAlbumRankListApi(params: AlbumCommentListParams) {
  return requestClient.get<AlbumCommentInfo[]>('/album/comment/list', {
    params,
  });
}

/**
 * 创建分类
 */
export async function createAlbumRankApi(params) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除评论
 */
export async function deleteAlbumRankApi(params: { id: number }) {
  return requestClient.delete('/album/comment/delete', { params });
}
