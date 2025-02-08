import type { BaseListApiParams } from '../typings';

import type { AlbumBarrageInfo } from '#/views/album/albumBarrage/typings';

import { requestClient } from '../request';

interface AlbumBarrageListParams extends BaseListApiParams {
  show_user: boolean;
}

/**
 * 获取弹幕列表
 */
export async function getAlbumBarrageListApi(params: AlbumBarrageListParams) {
  return requestClient.get<AlbumBarrageInfo[]>('/album/barrage/index', {
    params,
  });
}

/**
 * 创建弹幕
 */
export async function createAlbumBarrageApi(params) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除弹幕
 */
export async function deleteAlbumBarrageApi(params: { id: number }) {
  return requestClient.delete('/album/barrage/delete', { params });
}
