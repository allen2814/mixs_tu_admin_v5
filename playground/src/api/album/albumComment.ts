import type { BaseListApiParams } from '../typings';

import type {
  AlbumCommentFormData,
  AlbumCommentInfo,
  BatchAlbumCommentFormData,
} from '#/views/album/albumComment/typings';

import { requestClient } from '../request';

interface AlbumCommentListParams extends BaseListApiParams {
  cv_id?: number;
  show_user: boolean;
}

/**
 * 获取评论列表
 */
export async function getAlbumCommentListApi(params: AlbumCommentListParams) {
  return requestClient.get<AlbumCommentInfo[]>('/album/comment/list', {
    params,
  });
}

/**
 * 创建评论
 */
export async function createAlbumCommentApi(params: AlbumCommentFormData) {
  return requestClient.post('/album/comment/save', { ...params, is_fake: 1 });
}

/**
 * 批量创建评论
 */
export async function createBatchAlbumCommentApi(
  params: BatchAlbumCommentFormData,
) {
  return requestClient.post('/album/comment/batch', { ...params, is_fake: 1 });
}

/**
 * 删除评论
 */
export async function deleteAlbumCommentApi(data: { ids: number }) {
  return requestClient.delete('/album/comment/delete', { data });
}

/**
 * 恢复评论
 */
export async function recoverAlbumCommentApi(comment_id: number) {
  return requestClient.put(`/album/comment/recover/${comment_id}`);
}
