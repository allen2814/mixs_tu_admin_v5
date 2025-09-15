import type { BaseListApiParams } from '../typings';

import type {
  AlbumBarrageInfo,
  BatchAlbumBarrageFormData,
} from '#/views/album/albumBarrage/typings';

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
 * 批量创建弹幕
 */
export async function createBatchAlbumBarrageApi(
  params: BatchAlbumBarrageFormData,
) {
  return requestClient.post('/album/barrage/batch/add', {
    ...params,
    is_fake: 1,
  });
}

/**
 * 删除弹幕
 */
export async function deleteAlbumBarrageApi(data: { ids: number }) {
  return requestClient.delete('/album/barrage/delete', { data });
}

/**
 * 恢复弹幕
 */
export async function recoverAlbumBarrageApi(id: number) {
  return requestClient.put(`/album/barrage/recover/${id}`);
}

/**
 * 章节时长
 */
export async function getAlbumSoundDurationApi(id: number) {
  return requestClient.get(`/album/audio/duration/${id}`);
}
