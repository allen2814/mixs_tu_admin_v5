import type { BaseListApiParams } from '../typings';

import type { AlbumCommentLibraryInfo } from '#/views/album/albumCommentLibrary/typings';

import { requestClient } from '../request';

/**
 * 获取通用评论库列表
 */
export async function getAlbumCommentLibraryListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumCommentLibraryInfo[]>(
    '/album/comment/library/index',
    {
      params,
    },
  );
}

/**
 * 创建通用评论库
 */
export async function createAlbumCommentLibraryApi(params) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除通用评论库
 */
export async function deleteAlbumCommentLibraryApi(id: number) {
  return requestClient.delete(`/album/comment/library/delete/${id}`);
}
